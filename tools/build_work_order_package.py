#!/usr/bin/env python3
"""Build an image-system work-order package (one zip per issue, for one IMG chat).

  python3 tools/build_work_order_package.py --issue rex-fleet::rex-fleet-i03 --out DIR
        [--units RF_I03_P28 RF_I03_P29 ...] [--visions /path/to/StarSplitterVisions] [--chat NAME]
        [--skip-previous-page UNIT ... | all]

Without --units, the package covers every unit of the issue's complete-book manifest
that has no approved draft yet, in reading order.

The zip holds, for that issue:
  ORDER.md                      which IMG chat gets it, units in order, per-unit sources and panel count
  RULES.md                      the standing image rules (operations/img-rules.md)
  manifest.json                 machine-readable contents with SHA-256 of every file
  units/NN__UNIT.txt            the exact assembled recipe (RexPrompt's real assembler)
  references/approved/UNIT.ext  approved drafts used as previous-page or character references
  references/keeper/...         the Keeper reference images the package's units need (see below)
  released/*.pdf                the series' latest released issue, only if a unit's recipe names it
The IMG chat comes from operations/img-chats.json (or --chat). Read-only toward the repository.

Keeper references go only to the units that need them; nothing goes to every package:
  - Character sheets linked by ID: a recipe character ID, or its characters.json `handle`
    (DT_Ostra9 -> @dt.Ostra9), listed in an entry's `characters` gets that entry, on the units
    whose cast includes it.
  - Setting sheets linked by ID: an entry with `settings: [SETTING_ID, ...]` goes to the units whose
    recipe `setting` is one of those IDs. A link no unit of the series uses ships nowhere.
  - Every other sheet (unlinked characters and settings, vehicles, items, props) goes to the units
    whose scene text names it: the [SETTING], [SETTING CONTINUITY], [PANEL PLAN], [CAST] and
    [CHARACTERS] sections and the dialogue speaker labels. Page-composition, direction, region,
    continuity and house-style prose never counts. An unlinked character sheet reads only the [CAST]
    and [CHARACTERS] sections and the speaker labels. Case-insensitive whole-name match on the sheet name
    before " — ", without a parenthetical or a leading "The"; a " / " name needs every part, and a
    distinguishing word after the first " — " ("Last Drop — street") must appear too
    ("Thunderbreak — Encyclopedia V2 plate" -> "Thunderbreak"). A sheet linked by ID never uses this.
  - Generic or concept sheets (concepts, guide, lineup, worldbuilding, environments) and released
    story pages ("Released Issue 1 — ... (Page 004; Story Reference)", which may show cast) ship nowhere.
  - A Keeper image whose bytes duplicate one already attached is not attached again.
  Sheets that ship nowhere by rule are listed under `keeperNotShipped` in the build report.

Released issue PDF: attached only when a unit's recipe names the released issue PDF (its file
name, or "PDF" beside "released" or "Issue N"). Style lines such as "locked to released Issue 1"
do not attach it.

Character pages: a character's approved-page reference is the nearest approved page that shows them and
is neither a cover nor a draft superseded in production/drafts/superseded.json for its art (redraw, repair,
new; re-letter drafts stay eligible). With none, no page is attached (a Keeper sheet may still be) and the
build report lists the unit and character under `characterPageIneligible`. The previous approved page
follows the same rule; units that passed over a page are listed under `previousPageIneligible`.

Previous approved page: each unit normally gets the latest earlier approved page for immediate
continuity, lighting included. When the setting state changes at a unit (a different time,
tide or light from the page before), pass --skip-previous-page with those units, or `all` for
every unit in the package. Those units get no previous page; character references are unchanged.
"""
import argparse
import datetime as dt
import hashlib
import json
import re
import subprocess
import sys
import tempfile
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def read_json(p):
    return json.loads(Path(p).read_text(encoding="utf-8"))


def sha256(data):
    return hashlib.sha256(data).hexdigest()


def assemble(issue_key, units, series):
    with tempfile.TemporaryDirectory() as t:
        req, out = Path(t) / "req.json", Path(t) / "out.json"
        req.write_text(json.dumps({"issues": {issue_key: units}, "seriesCharacters": [series]}))
        subprocess.run(["node", str(ROOT / "tools/assemble_recipes.cjs"), str(req), str(out)], check=True, cwd=ROOT)
        return read_json(out)


def issue_number(issue_id):
    m = re.search(r"(?:e|i|v|c)(\d+)$", issue_id)
    return int(m.group(1)) if m else None


def latest_released_pdf(visions, slug, current_number):
    base = Path(visions) / "sites/visions/public/issues" / slug
    if not base.is_dir():
        return None
    best = None
    for d in sorted(base.glob("issue-*")):
        n = int(re.sub(r"\D", "", d.name) or 0)
        if current_number is not None and n >= current_number:
            continue
        pdfs = sorted(d.glob("*.pdf"))
        if pdfs and (best is None or n > best[0]):
            best = (n, pdfs[0])
    return best[1] if best else None


SIZE_LINES = {
    "5:8": "**Output size: native 5:8 portrait, e.g. 992 × 1586 (width ÷ height = 0.625 within 0.5%).** 2:3 is rejected for this issue.",
    "2:3": "**Output size: 1024 × 1536 portrait (2:3).** This issue is being finished at 2:3; 5:8 is rejected for this issue.",
    "strip": "**Output size: 1774 × 887 landscape strip**, matching the approved strips.",
}


def image_size(path):
    """(width, height) of a PNG or JPEG without third-party libraries."""
    data = Path(path).read_bytes()
    if data[:8] == b"\x89PNG\r\n\x1a\n":
        return int.from_bytes(data[16:20], "big"), int.from_bytes(data[20:24], "big")
    i = 2
    while i < len(data):
        if data[i] != 0xFF:
            i += 1
            continue
        marker = data[i + 1]
        if marker in (0xC0, 0xC1, 0xC2):
            return int.from_bytes(data[i + 7:i + 9], "big"), int.from_bytes(data[i + 5:i + 7], "big")
        i += 2 + int.from_bytes(data[i + 2:i + 4], "big")
    return None


def choose_size(requested, approved_drafts):
    """Publisher 2026-12-10: new packages are 5:8; an issue already mostly 2:3 is finished at 2:3."""
    counts = {"2:3": 0, "5:8": 0, "strip": 0, "other": 0}
    for d in approved_drafts:
        try:
            wh = image_size(ROOT / d["image"])
        except OSError:
            wh = None
        if not wh:
            continue
        r = wh[0] / wh[1]
        if r > 1.2:
            counts["strip"] += 1
        elif abs(r - 0.625) / 0.625 <= 0.01:
            counts["5:8"] += 1
        elif abs(r - 2 / 3) / (2 / 3) <= 0.02:
            counts["2:3"] += 1
        else:
            counts["other"] += 1
    if requested != "auto":
        return requested, counts
    if counts["strip"] and counts["strip"] >= counts["2:3"] + counts["5:8"]:
        return "strip", counts
    return ("2:3" if counts["2:3"] > counts["5:8"] else "5:8"), counts


GENERIC_SHEET = re.compile(r"(?<![a-z])(concepts?|guide|line-?up|worldbuilding|environments?)(?![a-z])", re.I)
RELEASED_PAGE_SHEET = re.compile(r"^released issue\b|\bstory reference\b", re.I)


def keeper_routes(entries, in_use=None, cast_names=()):
    """Route a series' Keeper entries. Returns {"series_wide", "linked", "named", "not_shipped"}.
    Nothing goes to every package: series_wide is always empty and kept for callers.
    - linked: sheets with settings[], for the units whose setting they name (`in_use`: setting IDs some
      unit of the series uses; None means all). A link no unit uses ships nowhere.
    - Sheets with characters[] reach units through keeper_character_index() only.
    - named: every other sheet (unlinked character, setting, vehicle, item, prop), for the units whose
      text names it (sheet_names / text_names). A sheet linked by ID never uses the name match.
    - not_shipped: (entry, reason) pairs that reach no unit by rule: generic or concept sheets, and
      released story pages (they may show cast), and unlinked character sheets named after a character
      that has a recipe ID (`cast_names`, from character_names()): those ship only when linked by ID,
      so a sheet left unlinked on purpose (Sunforge Nico, #835) never ships by name."""
    cast = {_fold(n) for n in cast_names}
    out = {"series_wide": [], "linked": [], "named": [], "not_shipped": []}
    for e in entries:
        name = e.get("name") or ""
        if e.get("settings"):
            if in_use is None or set(in_use) & set(e["settings"]):
                out["linked"].append(e)
            elif not e.get("characters"):
                out["not_shipped"].append((e, "linked to setting " + ", ".join(e["settings"]) + ", which no unit uses"))
        elif e.get("characters"):
            continue
        elif RELEASED_PAGE_SHEET.search(name):
            out["not_shipped"].append((e, "released story page (may show cast); not name-matched"))
        elif GENERIC_SHEET.search(name):
            out["not_shipped"].append((e, "generic or concept sheet"))
        elif e.get("type") == "character" and cast & {_fold(n) for n in sheet_names(name)}:
            out["not_shipped"].append((e, "names a character with a recipe ID but is not linked to it; ships only when linked"))
        else:
            out["named"].append(e)
    return out


def sheet_label(name):
    """What a sheet shows: its name before " — ", without a parenthetical ("Sea turtle (animal)" -> "Sea turtle")."""
    base = re.split(r"\s+—\s+", name or "", maxsplit=1)[0]
    return re.sub(r"\s*\([^)]*\)", "", base).strip()


SHEET_KIND = re.compile(r"(?<![a-z])(sheets?|plates?|references?|stud(?:y|ies)|concepts?)(?![a-z])", re.I)


def sheet_qualifier(name):
    """The distinguishing words after the first " — " when they are not a sheet kind: "Last Drop — street —
    setting sheet" -> ["street"], so the street and back-lot sheets each need their own word as well as
    "Last Drop". "Thunderbreak — Reference plate" -> []."""
    parts = re.split(r"\s+—\s+", name or "")
    return [q.strip() for q in parts[1:2] if q.strip() and not SHEET_KIND.search(q)]


def sheet_names(name):
    """The parts of a sheet's name, each without a leading "The". A " / " name has several parts and
    matches only when every part is named ("Hearing Media / Service Corridor" needs both)."""
    return [re.sub(r"^the\s+", "", n.strip(), flags=re.I) for n in sheet_label(name).split(" / ") if n.strip()]


# Recipe sections that describe what is on the page. Everything else (page composition, direction,
# region, continuity, house style) talks about the page or the production and is never name-matched.
SCENE_SECTIONS = ("SETTING", "SETTING CONTINUITY", "PANEL PLAN", "CAST", "CHARACTERS")
CAST_SECTIONS = ("CAST", "CHARACTERS")


def _sections(text):
    return {m.group(1): m.group(2) for m in re.finditer(r"^\[([A-Z][A-Z /&-]+)\]\s*\n(.*?)(?=^\[[A-Z][A-Z /&-]+\]\s*$|\Z)",
                                                         text or "", re.M | re.S)}


def dialogue_speakers(text):
    """Speaker labels of the [DIALOGUE] section ("Panel 2 — MAINTENANCE CLERK says" -> "MAINTENANCE CLERK says"),
    without the spoken words."""
    out = []
    for line in _sections(text).get("DIALOGUE", "").splitlines():
        label = re.split(r"[\"“]", line, maxsplit=1)[0]
        label = re.sub(r"^\s*panel\s+\d+\s*[—:-]?\s*", "", label, flags=re.I)
        if label.strip():
            out.append(label.strip())
    return out


def scene_text(text, character=False):
    """The parts of a recipe a name match may use: setting, panel plan, cast sections and dialogue speaker
    labels. An unlinked character sheet uses only the cast sections and speaker labels."""
    secs = _sections(text)
    return "\n".join([secs.get(n, "") for n in (CAST_SECTIONS if character else SCENE_SECTIONS)] + dialogue_speakers(text))


def name_match(text, name, character=False):
    """The matched snippet when the unit's scene text names the sheet (every " / " part), else None."""
    scene = scene_text(text, character)
    hits = []
    for part in sheet_names(name) + sheet_qualifier(name):
        m = text_names(scene, part)
        if not m:
            return None
        hits.append(m)
    return " | ".join(hits) or None


def cast_only(entry):
    """An unlinked character sheet of a person matches only cast sections and speaker labels. Animal sheets
    ("Dolphin (animal) — animal sheet") are scene subjects and match scene text like props."""
    return entry.get("type") == "character" and not re.search(r"(?<![a-z])animal(?![a-z])", entry.get("name") or "", re.I)


def unit_names_sheet(text, name, character=False):
    return name_match(text, name, character) is not None


def _fold(text):
    """Lower case, apostrophes dropped, hyphens and underscores as spaces ("Vael-Tor" = "Vael Tor")."""
    return re.sub(r"[-_]", " ", re.sub(r"['’]", "", text or "")).lower()


def text_names(text, label):
    """Case-insensitive whole-name match of `label` in `text`, plural allowed ("dolphins" names "Dolphin").
    Returns the matched text with some context (truthy) or None."""
    words = _fold(label).split()
    if not words:
        return None
    folded = _fold(text)
    m = re.search(r"(?<![a-z0-9])" + r"\s+".join(re.escape(w) for w in words) + r"(?:e?s)?(?![a-z0-9])", folded)
    if not m:
        return None
    return re.sub(r"\s+", " ", folded[max(0, m.start() - 40):m.end() + 40]).strip()


def names_released_pdf(text, pdf):
    """True when recipe text names the released issue PDF: its file name or stem, or "PDF" beside
    "released" or "Issue N" in the same sentence."""
    low = (text or "").lower()
    if pdf is not None and (pdf.name.lower() in low or pdf.stem.lower() in low):
        return True
    return re.search(r"\b(released|issue\s*\d+)\b[^.\n]{0,80}\bpdf\b|\bpdf\b[^.\n]{0,80}\b(released|issue\s*\d+)\b",
                     low) is not None


def settings_in_use(series_issues):
    """Every setting ID a unit of the series uses (assemble_recipes.cjs seriesCharacters output)."""
    return {s for v in series_issues.values() if not v.get("error")
            for ids in (v.get("settings") or {}).values() for s in ids}


def setting_references_for(unit_settings, linked):
    """Setting-linked Keeper entries whose settings[] names one of the unit's setting IDs, in manifest order."""
    wanted = set(unit_settings or [])
    return [e for e in linked if wanted.intersection(e["settings"])]


def character_handles(series):
    """Recipe character ID -> production handle (characters.json `handle`, as index.html getHandle),
    for every show of the series. Division Threshold recipes name DT_* IDs; Keeper lists @dt.* handles."""
    out = {}
    for show in read_json(ROOT / "data/shows.json"):
        name = str(show.get("seriesName") or show.get("name") or show.get("id") or "").split(" — ")[0].strip()
        if (show.get("seriesId") or re.sub(r"^-|-$", "", re.sub(r"[^a-z0-9]+", "-", name.lower()))) != series:
            continue
        f = ROOT / (show.get("basePath") or "data") / "characters.json"
        if f.is_file():
            for cid, e in read_json(f).items():
                if isinstance(e, dict) and isinstance(e.get("handle"), str) and e["handle"] != cid:
                    out.setdefault(cid, e["handle"])
    return out


def character_names(series):
    """Every character name, recipe ID and handle of the series' characters.json files."""
    out = set()
    for show in read_json(ROOT / "data/shows.json"):
        name = str(show.get("seriesName") or show.get("name") or show.get("id") or "").split(" — ")[0].strip()
        if (show.get("seriesId") or re.sub(r"^-|-$", "", re.sub(r"[^a-z0-9]+", "-", name.lower()))) != series:
            continue
        f = ROOT / (show.get("basePath") or "data") / "characters.json"
        if f.is_file():
            for cid, e in read_json(f).items():
                out.add(cid)
                if isinstance(e, dict):
                    out.update(v for v in (e.get("name"), e.get("handle")) if isinstance(v, str))
    return out


def keeper_character_index(series, entries):
    """Character ID or handle -> the first Keeper entry whose `characters` lists it. A recipe ID
    also reaches the entry of its characters.json handle."""
    index = {}
    for k in entries:
        for c in k.get("characters", []):
            index.setdefault(c, k)
    for cid, handle in character_handles(series).items():
        if cid not in index and handle in index:
            index[cid] = index[handle]
    return index


def git_blob_sha(path):
    data = Path(path).read_bytes()
    return hashlib.sha1(b"blob %d\0" % len(data) + data).hexdigest()


def superseded_drafts(series, approved_series):
    """{(issueId, recipeId): {kind, ...}} for approved drafts of the series that an open readiness item
    (re-letter, redraw, repair, new) supersedes, when the item names the current draft blob or none."""
    f = ROOT / "production/drafts/superseded.json"
    out = {}
    if not f.is_file():
        return out
    for e in read_json(f).get("open", []):
        parts = e.get("key", "").split("::")
        if len(parts) != 3 or parts[0] != series or e.get("kind") not in ("re-letter", "redraw", "repair", "new"):
            continue
        d = approved_series.get((parts[1], parts[2]))
        if d and (not e.get("draftBlobSha") or (ROOT / d["image"]).is_file() and git_blob_sha(ROOT / d["image"]) == e["draftBlobSha"]):
            out.setdefault((parts[1], parts[2]), set()).add(e["kind"])
    return out


# Superseded kinds whose art may not be a reference. A re-letter draft's art is fine (COS, 12-18).
ART_SUPERSEDED = {"redraw", "repair", "new"}


def reference_ineligible(unit, draft, superseded):
    """Why an approved draft may not be a previous-page or character reference, or None."""
    if "COVER" in unit.upper():
        return "cover"
    kinds = sorted(superseded.get((draft["issueId"], unit), set()) & ART_SUPERSEDED)
    return f"superseded: {', '.join(kinds)}" if kinds else None


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--issue", required=True)
    ap.add_argument("--units", nargs="*")
    ap.add_argument("--out", required=True)
    ap.add_argument("--visions", default=str(ROOT.parent / "starsplittervisions"))
    ap.add_argument("--chat")
    ap.add_argument("--size", choices=["auto", "5:8", "2:3"], default="auto",
                    help="Output shape. auto (default): finish an issue that is already mostly 2:3 at 2:3; "
                         "everything else, including new issues, is 5:8 (publisher, 2026-12-10)")
    ap.add_argument("--skip-previous-page", nargs="+", metavar="UNIT", default=[],
                    help="Units (or `all`) whose setting state changes: do not attach the previous approved page "
                         "for lighting continuity. Default: every unit gets it")
    ap.add_argument("--regenerate", action="store_true",
                    help="The listed --units replace existing approved drafts: never use those drafts as references")
    a = ap.parse_args()

    series, issue = a.issue.split("::")
    book = read_json(ROOT / "production/book-manifests.json")["issues"].get(a.issue)
    if book:
        order = book["units"]
    else:
        # Issues without a complete-book manifest (e.g. nested strip volumes): use the assembler's order.
        order = assemble(a.issue, [], series)["issues"][a.issue].get("order") or []
        if not order:
            sys.exit(f"ERROR: no complete-book manifest or assembled order for {a.issue}")
    drafts = read_json(ROOT / "production/drafts/manifest.json")["drafts"]
    if a.regenerate and not a.units:
        sys.exit("ERROR: --regenerate needs --units")
    replaced = set(a.units or []) if a.regenerate else set()
    drafts = {k: d for k, d in drafts.items()
              if not (d["seriesId"] == series and d["issueId"] == issue and d["recipeId"] in replaced)}
    approved = {d["recipeId"]: d for d in drafts.values() if d["seriesId"] == series and d["issueId"] == issue}
    size, shape_counts = choose_size(a.size, approved.values())
    units = a.units or [u for u in order if u not in approved]
    stray = [u for u in units if u not in order]
    if stray:
        sys.exit(f"ERROR: units not in the book: {stray}")
    units = [u for u in order if u in units]
    if not units:
        sys.exit("ERROR: nothing to order; every unit has an approved draft")
    skip_prev = set(a.skip_previous_page)
    if "all" in skip_prev:
        skip_prev = set(units)
    stray = sorted(skip_prev - set(units))
    if stray:
        sys.exit(f"ERROR: --skip-previous-page units not in this package: {stray}")

    chats = read_json(ROOT / "operations/img-chats.json")["chats"]
    chat = a.chat or chats.get(series, {}).get("chat")
    if not chat:
        sys.exit(f"ERROR: no IMG chat mapped for {series} in operations/img-chats.json; pass --chat")

    data = assemble(a.issue, units, series)
    info = data["issues"][a.issue]
    series_issues = data["characters"][series]

    # Approved drafts of the series in reading order, for previous-page and character references.
    series_order = []
    for key, v in series_issues.items():
        if v.get("error"):
            continue
        for u in v["order"]:
            series_order.append((key, u, v["units"].get(u, [])))
    approved_series = {(d["issueId"], d["recipeId"]): d for d in drafts.values() if d["seriesId"] == series}
    superseded = superseded_drafts(series, approved_series)

    def approved_before(unit):
        """Approved drafts that come before `unit` in series reading order, latest first."""
        idx = next(i for i, (k, u, _) in enumerate(series_order) if k == a.issue and u == unit)
        out = []
        for k, u, chars in reversed(series_order[:idx]):
            d = approved_series.get((k.split("::")[1], u))
            if d:
                out.append((u, d, chars))
        return out

    def approved_after(unit):
        """Approved drafts later in the same issue (used when a unit sits inside a gap), nearest first."""
        idx = next(i for i, (k, u, _) in enumerate(series_order) if k == a.issue and u == unit)
        out = []
        for k, u, chars in series_order[idx + 1:]:
            if k != a.issue:
                break
            d = approved_series.get((k.split("::")[1], u))
            if d:
                out.append((u, d, chars))
        return out

    files = {}  # arcname -> source path

    def add_approved(unit, d):
        arc = f"references/approved/{unit}{Path(d['image']).suffix.lower()}"
        files[arc] = ROOT / d["image"]
        return arc

    keeper = read_json(ROOT / "production/references/reference-keeper-manifest.json")["references"]
    keeper_all = []
    for r in keeper.values():
        if r.get("seriesId") == series and (ROOT / r["image"]).is_file():
            arc = f"references/keeper/{r.get('type', 'other')}/{Path(r['image']).name}"
            k = {"file": arc, "type": r.get("type"), "name": r.get("name") or "(unnamed)",
                 "characters": r.get("characters", [])}
            if r.get("settings"):
                k["settings"] = r["settings"]
            k["_src"] = ROOT / r["image"]
            keeper_all.append(k)
    routes = keeper_routes(keeper_all, settings_in_use(series_issues), character_names(series))
    series_refs, setting_linked = routes["series_wide"], routes["linked"]
    keeper_used = set()
    keeper_by_digest = {}  # SHA-256 of an attached Keeper image -> its arcname (OPS-0216: no byte duplicates)

    def add_keeper(k):
        digest = sha256(Path(k["_src"]).read_bytes())
        if digest in keeper_by_digest:
            return keeper_by_digest[digest]
        keeper_by_digest[digest] = k["file"]
        files[k["file"]] = k["_src"]
        keeper_used.add(k["file"])
        return k["file"]

    for k in series_refs:
        add_keeper(k)
    extras_file = ROOT / "production/references/generic-extras.json"
    extras = set(read_json(extras_file)["series"].get(series, {}).get("characters", [])) if extras_file.is_file() else set()
    keeper_for = keeper_character_index(series, keeper_all)

    plan = []
    no_page = []  # characters whose only approved pages are covers or superseded drafts
    prev_passed = []  # units whose nearest earlier approved page was a cover or a superseded draft
    for pos, unit in enumerate(units, 1):
        u = info["units"].get(unit, {})
        before = approved_before(unit)
        skipped = unit in skip_prev
        passed = []
        for bu, bd, _ in before:  # nearest earlier approved page that is not a cover or art-superseded
            why = reference_ineligible(bu, bd, superseded)
            if not why:
                break
            passed.append(f"{bu} ({why})")
        prev_hit = next(((bu, bd) for bu, bd, _ in before if not reference_ineligible(bu, bd, superseded)), None)
        if passed and not skipped:
            prev_passed.append({"unit": unit, "skipped": passed})
        prev = add_approved(*prev_hit) if prev_hit and not skipped else None
        prev_unit = prev_hit[0] if prev_hit and not skipped else None
        char_refs = {}
        after = approved_after(unit)
        for h in u.get("characters", []):
            # A character's approved page is never a cover or a superseded draft (redraw, repair, re-letter,
            # new; production/drafts/superseded.json). Drafts replaced by --regenerate are already gone.
            shown = [(bu, bd) for bu, bd, chars in before + after if h in chars]
            eligible = [(bu, bd) for bu, bd in shown if not reference_ineligible(bu, bd, superseded)]
            hit = next(((bu, bd) for bu, bd, chars in before if h in chars and (bu, bd) in eligible), None)
            if not hit:  # inside a gap: a later approved page of this issue may already show the character
                hit = next(((bu, bd) for bu, bd, chars in after if h in chars and (bu, bd) in eligible), None)
            if not hit and shown:
                no_page.append({"unit": unit, "character": h,
                                "skipped": [f"{bu} ({reference_ineligible(bu, bd, superseded)})" for bu, bd in shown]})
            if hit:
                char_refs[h] = add_approved(hit[0], hit[1])
            elif h in extras:
                char_refs[h] = "generic"
            else:  # no approved page yet: a Keeper sheet that lists the character still fixes the look
                char_refs[h] = add_keeper(keeper_for[h]) if h in keeper_for else None
        name = f"units/{order.index(unit) + 1:03d}__{unit}.txt"
        text = u.get("text") or ""
        # Count panels from the panel plan as well as the dialogue: silent panels have no dialogue label.
        panel_nums = [int(m) for m in re.findall(r"^Panel (\d+)\b", text, re.M)]
        plan_block = re.search(r"^\[PANEL PLAN\]\n(.*?)(?=^\[|\Z)", text, re.M | re.S)
        # A full-page splash numbers its notes, not its panels: count it from the dialogue labels only.
        if plan_block and not re.search(r"full-page|splash", plan_block.group(1), re.I):
            panel_nums += [int(m) for m in re.findall(r"^(\d+)\.\s", plan_block.group(1), re.M)]
        canon = {h: add_keeper(keeper_for[h]) for h in u.get("characters", [])
                 if h in keeper_for and char_refs.get(h) != keeper_for[h]["file"]}
        unit_settings = u.get("settings", [])
        setting_refs = list(dict.fromkeys(add_keeper(k) for k in setting_references_for(unit_settings, setting_linked)))
        named_refs = {}
        for k in routes["named"]:
            if unit_names_sheet(text, k["name"], character=cast_only(k)):
                f = add_keeper(k)
                if f not in named_refs:
                    named_refs[f] = f"{k['type']} reference ({sheet_label(k['name'])})"
        plan.append({"sequence": pos, "canonReferences": canon, "readingOrder": order.index(unit) + 1, "unit": unit, "recipe": name,
                     "recipeError": u.get("error"), "panels": max(panel_nums) if panel_nums else None, "previousApproved": prev, "previousApprovedUnit": prev_unit,
                     "previousApprovedSkipped": skipped, "characterReferences": char_refs,
                     "settings": unit_settings, "settingReferences": setting_refs, "namedReferences": list(named_refs),
                     "_namedLabels": named_refs})
    keeper_files = [{x: v for x, v in k.items() if x != "_src"} for k in keeper_all if k["file"] in keeper_used]

    slug = read_json(ROOT / "production/visual-sources.json")["series"].get(series, {}).get("visionsSlug", series)
    pdf = latest_released_pdf(a.visions, slug, issue_number(issue))
    pdf_units = [p["unit"] for p in plan if pdf and names_released_pdf(info["units"].get(p["unit"], {}).get("text"), pdf)]
    pdf_arc = f"released/{pdf.name}" if pdf and pdf_units else None
    if pdf_arc:
        files[pdf_arc] = pdf
    for p in plan:
        p["releasedPdf"] = pdf_arc if p["unit"] in pdf_units else None

    today = dt.date.today().isoformat()
    label = f"{info.get('seriesName', series)} — {info.get('issueLabel', issue)}"
    rules = (ROOT / "operations/img-rules.md").read_bytes()
    rules_version = sha256(rules)[:12]
    lines = [
        f"# Work order: {label}",
        "",
        f"**Give this package to the image chat: “{chat}”.** It is for that chat only.",
        "",
        f"Prepared {today} from RexPrompt. {len(plan)} unit(s); each unit is one page. Make them in the order below.",
        "",
        *(["**Regeneration:** these units replace existing approved pages. Do not look at or reuse the pages being replaced; "
           "the references below are the only approved art to match."] if replaced else []),
        "",
        SIZE_LINES[size] + (f" (Approved pages in this issue: {shape_counts['2:3']} at 2:3, {shape_counts['5:8']} at 5:8.)" if size != "strip" else "") + " See `RULES.md`, Output.",
        "",
        f"Follow `RULES.md` (version {rules_version}) for every unit. It covers receiving the package, one unit per page, "
        f"sources, output size, lettering and how to present each page.",
        "",
        "## Units",
        "",
    ]
    for p in plan:
        lines.append(f"### {p['sequence']}. {p['unit']} (page {p['readingOrder']} of {len(order)})")
        lines.append(f"- Recipe: `{p['recipe']}`" + (f" — **could not assemble: {p['recipeError']}**" if p["recipeError"] else ""))
        if p["panels"]:
            lines.append(f"- Panels: {p['panels']}")
        if p["previousApprovedSkipped"]:
            lines.append("- Previous approved page: withheld; the setting state changes here, so do not carry over its light. "
                         "Use the recipe and any setting reference.")
        else:
            lines.append(f"- Previous approved page: `{p['previousApproved']}` ({p['previousApprovedUnit']})" if p["previousApproved"] else "- Previous approved page: none yet")
        for f in p["settingReferences"]:
            lines.append(f"- Setting reference ({', '.join(p['settings'])}): `{f}`")
        for f, label in p.pop("_namedLabels").items():
            lines.append(f"- {label[0].upper()}{label[1:]}: `{f}`")
        if p["releasedPdf"]:
            lines.append(f"- Released issue PDF (the recipe names it): `{p['releasedPdf']}`")
        for h, f in p["characterReferences"].items():
            if f == "generic":
                lines.append(f"- {h}: generic extra, no fixed look")
                continue
            if f and h in p["canonReferences"]:
                lines.append(f"- {h}: canon look `{p['canonReferences'][h]}`; latest approved page `{f}`")
                continue
            lines.append(f"- {h}: `{f}`" + (" (Keeper sheet: find this character on it)" if f and f.startswith("references/keeper/") else "") if f else f"- {h}: **no approved image yet — this page sets the look; flag it for the publisher**")
        lines.append("")
    lines += ["## Series references", ""]
    lines += [f"- {k['type']}: {k['name']} — `{k['file']}`" for k in series_refs] or (
        ["- None; Keeper references are attached to the units above that need them."] if keeper_used
        else ["- No Keeper references for these units."])
    lines += ["", "## Released canon", "",
              f"- `{pdf_arc}` (named by {', '.join(pdf_units)})" if pdf_arc
              else "- Not attached: no unit's recipe names the released issue PDF." if pdf
              else "- No released issue of this series yet.", ""]

    out = Path(a.out)
    out.mkdir(parents=True, exist_ok=True)
    chat_slug = re.sub(r"[^A-Za-z0-9]+", "-", chat).strip("-")
    zpath = out / f"{chat_slug}__{issue}__{today}.zip"
    manifest = {"schemaVersion": 1, "issue": a.issue, "chat": chat, "prepared": today, "rulesVersion": rules_version, "outputSize": size, "units": plan,
                "keeper": keeper_files, "releasedPdf": pdf_arc, "files": {}}
    with zipfile.ZipFile(zpath, "w", zipfile.ZIP_DEFLATED) as z:
        for p in plan:
            text = info["units"].get(p["unit"], {}).get("text") or f"RECIPE NOT AVAILABLE: {p['recipeError']}\n"
            z.writestr(p["recipe"], text)
            manifest["files"][p["recipe"]] = sha256(text.encode())
        for arc, src in sorted(files.items()):
            data_bytes = Path(src).read_bytes()
            z.writestr(arc, data_bytes, compress_type=zipfile.ZIP_STORED)
            manifest["files"][arc] = sha256(data_bytes)
        z.writestr("RULES.md", rules)
        manifest["files"]["RULES.md"] = sha256(rules)
        z.writestr("ORDER.md", "\n".join(lines) + "\n")
        z.writestr("manifest.json", json.dumps(manifest, indent=2) + "\n")
    print(json.dumps({"package": str(zpath), "chat": chat, "units": len(plan),
                      "bytes": zpath.stat().st_size, "files": len(manifest["files"]) + 2, "releasedPdf": pdf_arc,
                      "keeperNotShipped": [{"file": e["file"], "name": e["name"], "reason": why} for e, why in routes["not_shipped"]],
                      "characterPageIneligible": no_page,
                      "previousPageIneligible": prev_passed,
                      "firstAppearances": sorted({h for p in plan for h, f in p["characterReferences"].items() if not f})}, indent=2))


if __name__ == "__main__":
    main()
