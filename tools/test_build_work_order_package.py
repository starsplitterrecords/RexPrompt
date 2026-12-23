#!/usr/bin/env python3
"""Work-order packages carry only the Keeper references their units need: character sheets for
each unit's cast (recipe IDs reach the sheet of their characters.json handle), setting sheets for
the units whose setting they name, vehicle and item sheets for the units whose text names them,
no byte-duplicate images and no released PDF unless a recipe names it. --skip-previous-page
withholds the previous approved page per unit or for the whole package."""
import importlib.util
import json
import subprocess
import sys
import tempfile
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BUILDER = ROOT / "tools/build_work_order_package.py"
spec = importlib.util.spec_from_file_location("wop", BUILDER)
wop = importlib.util.module_from_spec(spec)
spec.loader.exec_module(wop)


def build(issue, units, *extra):
    with tempfile.TemporaryDirectory() as t:
        r = subprocess.run([sys.executable, str(BUILDER), "--issue", issue, "--units", *units, "--out", t,
                            "--chat", "TEST", "--visions", str(Path(t) / "none"), *extra],
                           cwd=ROOT, capture_output=True, text=True)
        if r.returncode:
            return r, None, None, None
        z = zipfile.ZipFile(json.loads(r.stdout)["package"])
        m = json.loads(z.read("manifest.json"))
        check_needed(m, z)
        return r, m, z.read("ORDER.md").decode(), set(z.namelist())


def check_needed(m, z):
    """Every Keeper image in a package is one some unit (or, for a series reference, every unit) uses;
    no two Keeper images in it have the same bytes; the duplicate a8939324 (OPS-0216) is never attached."""
    used = {f for u in m["units"] for f in [*u["characterReferences"].values(), *u["canonReferences"].values(),
                                             *u["settingReferences"], *u["namedReferences"]] if f}
    series_wide = {k["file"] for k in m["keeper"]} - used
    order = z.read("ORDER.md").decode().split("## Series references", 1)[1]
    assert all(f"`{f}`" in order for f in series_wide), f"Keeper images no unit needs: {sorted(series_wide)}"
    keeper = [n for n in z.namelist() if n.startswith("references/keeper/")]
    assert sorted(keeper) == sorted(k["file"] for k in m["keeper"])
    digests = [m["files"][n] for n in keeper]
    assert len(digests) == len(set(digests)), "byte-duplicate Keeper images in one package"
    assert not any("a8939324" in n for n in z.namelist()), "a8939324 duplicates thunderbreak-bridge (OPS-0216)"
    assert not any(n.startswith("released/") for n in z.namelist()) or any(u["releasedPdf"] for u in m["units"])


# 1. Selection logic.
a = {"file": "a", "type": "setting", "characters": [], "settings": ["S_x"]}
b = {"file": "b", "type": "setting", "characters": [], "settings": ["S_y", "S_x__c05"]}
c = {"file": "c", "type": "character", "characters": ["C_1"]}
d = {"file": "d", "type": "setting", "characters": [], "settings": []}
e = {"file": "e", "type": "character", "characters": []}
v = {"file": "v", "type": "vehicle", "name": "Thunderbreak — Encyclopedia V2 plate", "characters": []}
g = {"file": "g", "type": "setting", "name": "Sunforge Worldbuilding Setting Guide", "characters": []}
g2 = {"file": "g2", "type": "setting", "name": "Exterior_Environments", "characters": []}
rp = {"file": "rp", "type": "setting", "name": "Released Issue 1 — Municipal Office (Page 014; Story Reference)"}
n = {"file": "n", "type": "character", "name": "Nico — character sheet", "characters": []}
routes = wop.keeper_routes([a, b, c, d, e, v, g, g2, rp, n], None, {"Nico", "C_sun_nico"})
assert routes["linked"] == [a, b] and routes["series_wide"] == [], "nothing goes to every package"
assert routes["named"] == [d, e, v], "unlinked character, setting and vehicle sheets route by name"
assert [x for x, _ in routes["not_shipped"]] == [g, g2, rp, n], \
    "generic sheets, released story pages and an unlinked sheet of a character with an ID ship nowhere"
assert wop.setting_references_for(["S_x"], routes["linked"]) == [a]
assert wop.setting_references_for(["S_x__c05"], routes["linked"]) == [b]
assert wop.setting_references_for(["S_z"], routes["linked"]) == []
assert wop.setting_references_for([], routes["linked"]) == []
# A link no unit of the series uses ships nowhere (reverses the 3b0e0bd8 series-wide fallback).
routes = wop.keeper_routes([a, b, c, d], {"S_x"})
assert routes["linked"] == [a] and [x for x, _ in routes["not_shipped"]] == [b] and routes["named"] == [d]
# No series-wide fallback, even in a series with no setting-linked sheet (Vikings).
assert wop.keeper_routes([c, d, e])["series_wide"] == []
assert wop.sheet_names("The Last Drop Saloon — setting sheet") == ["Last Drop Saloon"]
assert wop.sheet_names("Undercity Transit / Service Spine — setting sheet") == ["Undercity Transit", "Service Spine"]
# Name match reads only scene text: setting, panel plan, cast sections and dialogue speaker labels.
scene = "Style line: Vael Tor house look.\n[SETTING]\nVael-Tor ridge.\n[PANEL PLAN]\n1. Two dolphins surface.\n" \
        "[PAGE COMPOSITION]\n- reserve for the opening clerk exchange.\n[DIALOGUE]\nPanel 1 — RAE says \"Iva went to the librarian.\"\n"
assert wop.unit_names_sheet(scene, "Vael Tor — location studies")
assert wop.unit_names_sheet(scene, "Dolphin (animal) — animal sheet")
assert not wop.unit_names_sheet(scene, "Dolphin (animal) — animal sheet", character=True), \
    "an unlinked character sheet reads only [CAST], [CHARACTERS] and speaker labels, not the panel plan"
assert wop.cast_only({"type": "character", "name": "Librarian — character sheet"})
assert not wop.cast_only({"type": "character", "name": "Ray (animal) — animal sheet"}), "animals match scene text"
assert wop.unit_names_sheet(scene + "[CAST]\nA librarian at the desk.\n", "Librarian — character sheet", character=True)
# A distinguishing word after the first " — " must appear as well as the name.
assert wop.sheet_qualifier("Last Drop — back lot — setting sheet") == ["back lot"]
assert wop.sheet_qualifier("Thunderbreak — Reference plate") == [] and wop.sheet_qualifier("Vael Tor — location studies") == []
assert not wop.unit_names_sheet("[SETTING]\nThe Last Drop saloon.\n", "Last Drop — back lot — setting sheet")
assert wop.unit_names_sheet("[SETTING]\nThe Last Drop saloon.\n[PANEL PLAN]\n1. The rig slews into the back lot.\n",
                            "Last Drop — back lot — setting sheet")
# Re-letter drafts stay eligible references; redraw, repair, new and covers do not.
dd = {"issueId": "i"}
assert wop.reference_ineligible("X_P01", dd, {("i", "X_P01"): {"re-letter"}}) is None
assert wop.reference_ineligible("X_P01", dd, {("i", "X_P01"): {"re-letter", "repair"}}) == "superseded: repair"
assert wop.reference_ineligible("X_COVER", dd, {}) == "cover"
assert not wop.unit_names_sheet(scene.replace("dolphins", "dolphinarium"), "Dolphin (animal) — animal sheet")
assert not wop.unit_names_sheet(scene, "Opening Clerk — character sheet", character=True), "page-composition prose"
assert not wop.unit_names_sheet(scene, "Iva — character sheet", character=True), "spoken words are not cast"
assert wop.unit_names_sheet(scene, "Rae — character sheet", character=True), "speaker labels are cast"
assert not wop.unit_names_sheet(scene.replace("[SETTING]\nVael-Tor ridge.", "[SETTING]\nRidge."),
                                "Vael Tor — location studies"), "style lines outside the sections never match"
assert not wop.unit_names_sheet("[PANEL PLAN]\n1. Outside in the damp service corridor.\n",
                                "Hearing Media / Service Corridor — setting sheet"), "a / name needs every part"
assert wop.settings_in_use({"s::i": {"settings": {"U1": ["S_x"], "U2": []}}, "s::j": {"error": "x"}}) == {"S_x"}
# Vehicle and item sheets: case-insensitive whole-name match on the name before " — ", no parenthetical.
assert wop.sheet_label("Thunderbreak — Encyclopedia V2 plate") == "Thunderbreak"
assert wop.sheet_label("Sea turtle (animal) — animal sheet") == "Sea turtle"
assert wop.text_names("the THUNDERBREAK holds station", "Thunderbreak")
assert wop.text_names("aboard the Dawnward\nHorizon", "Dawnward Horizon")
assert wop.text_names("Jessie’s rig idles", "Jessie's rig") and wop.text_names("Dominion's Reach", "Dominions Reach")
assert not wop.text_names("Thunderbreakers", "Thunderbreak") and not wop.text_names("Dawnward only", "Dawnward Horizon")
# Released PDF: only when the recipe names the PDF, not house-style lines about released Issue 1.
pdf = Path("released/rex-fleet-issue-01-green-corridor.pdf")
assert not wop.names_released_pdf("House style, locked to released Issue 1: hand-painted comic illustration.", pdf)
assert not wop.names_released_pdf("Match released Issue 1 interior-story visual canon.", pdf)
assert wop.names_released_pdf("Pixel-read page 12 of the released Issue 1 PDF for the hangar.", pdf)
assert wop.names_released_pdf("See rex-fleet-issue-01-green-corridor.pdf, page 3.", pdf)

# 2. Low Tide: the control-room sheet goes only to the control-room unit, not to the whole package.
keeper = json.loads((ROOT / "production/references/reference-keeper-manifest.json").read_text())["references"]
lt = [r for r in keeper.values() if r["seriesId"] == "low-tide"]
control = "references/keeper/setting/lt-municipal-control-room.png"
r, m, order, names = build("low-tide::low-tide-c04", ["LT_C04_P17", "LT_C04_P18"])
assert m, r.stderr
units = {u["unit"]: u for u in m["units"]}
assert units["LT_C04_P18"]["settings"] == ["S_lt_municipal_control_room"]
assert units["LT_C04_P18"]["settingReferences"] == [control]
assert units["LT_C04_P17"]["settingReferences"] == []
assert control in names
for other in ("lt-harbor-phase.png", "lt-harbor-phase-transit.png"):
    assert f"references/keeper/setting/{other}" not in names, f"{other} serves no unit in this package"
assert f"- Setting reference (S_lt_municipal_control_room): `{control}`" in order
series_section = order.split("## Series references", 1)[1].split("## Released canon", 1)[0]
assert "setting:" not in series_section, "setting-linked references are not series-wide"
lt_sheets = {f"references/keeper/{r_['type']}/{Path(r_['image']).name}" for r_ in lt}
cast = {h for u in units.values() for h in u["characterReferences"]}
assert {k["file"] for k in m["keeper"] if "settings" not in k} == {
    u["canonReferences"][h] for u in units.values() for h in u["canonReferences"]}, "character sheets only for the cast"
assert len(lt_sheets) > len(m["keeper"])
# Default: both units get their previous approved page.
assert all(u["previousApproved"] and not u["previousApprovedSkipped"] for u in units.values())

# 3. --skip-previous-page for one unit, then for the package.
r, m, order, _ = build("low-tide::low-tide-c04", ["LT_C04_P17", "LT_C04_P18"], "--skip-previous-page", "LT_C04_P18")
units = {u["unit"]: u for u in m["units"]}
assert units["LT_C04_P18"]["previousApproved"] is None and units["LT_C04_P18"]["previousApprovedSkipped"]
assert units["LT_C04_P17"]["previousApproved"] and not units["LT_C04_P17"]["previousApprovedSkipped"]
assert units["LT_C04_P18"]["characterReferences"], "character references are unchanged"
assert "Previous approved page: withheld" in order
r, m, _, _ = build("low-tide::low-tide-c04", ["LT_C04_P17", "LT_C04_P18"], "--skip-previous-page", "all")
assert all(u["previousApproved"] is None and u["previousApprovedSkipped"] for u in m["units"])
r, m, _, _ = build("low-tide::low-tide-c04", ["LT_C04_P17"], "--skip-previous-page", "LT_C04_P18")
assert m is None and "not in this package" in r.stderr

# 4. Vikings has no settings[]: nothing goes series-wide; its released story pages (they show cast) ship
# nowhere; character sheets go to the cast only.
ss = [r_ for r_ in keeper.values() if r_["seriesId"] == "vikings-2026" and (ROOT / r_["image"]).is_file()]
assert ss and not any(r_.get("settings") for r_ in ss)
r, m, order, names = build("vikings-2026::vikings-2026-s1-e04", ["VIK_S1E04_P01"])
assert m, r.stderr
canon = set(m["units"][0]["canonReferences"].values())
assert sorted(k["file"] for k in m["keeper"]) == sorted(canon | set(m["units"][0]["namedReferences"]))
assert not any(n.startswith("references/keeper/setting/") for n in names), "released story pages stay out"
not_shipped = {x["name"] for x in json.loads(r.stdout)["keeperNotShipped"]}
assert any(x.startswith("Released Issue 1") for x in not_shipped)
assert all(u["settingReferences"] == [] for u in m["units"])
assert "Setting reference" not in order and "Previous approved page: withheld" not in order

# 5. Azure Reach setting references (keeper ingest 55470fa6) are linked per unit, not series-wide.
ar = [r_ for r_ in keeper.values() if r_["seriesId"] == "azure-reach"]
ar_linked = wop.keeper_routes(ar)["linked"]
assert ar_linked, "Azure Reach has setting-linked Keeper references"
r, m, _, _ = build("azure-reach::azure-reach-s1-e02", ["AZR_S1E02_P01"])
assert m, r.stderr
# P01 is in AZR_DolphinGallery, which has a setting sheet since the 12-18 ingest: only that sheet comes along.
unit_refs = {f: set(u["settings"]) for u in m["units"] for f in u["settingReferences"]}
assert all(set(k["settings"]) & unit_refs.get(k["file"], set()) for k in m["keeper"] if "settings" in k), \
    "setting-linked references are not series-wide"
assert len([k for k in m["keeper"] if "settings" in k]) < len(ar_linked)
# 6. Division Threshold recipes name DT_* character IDs; Keeper lists @dt.* handles (characters.json `handle`).
handles = wop.character_handles("division-threshold")
assert handles["DT_Ostra9"] == "@dt.Ostra9" and handles["DT_DirectorRinn"] == "@dt.Rinn"
r, m, order, _ = build("division-threshold::division-threshold-s1-e02", ["DT_E002_P01"])
assert m, r.stderr
canon = m["units"][0]["canonReferences"]
assert canon.get("DT_Ostra9") == "references/keeper/character/ostra-9.png", canon
assert canon.get("DT_Nico14") == "references/keeper/character/nico-14.png", canon
# 7. Every series: each unit's characters, settings and named vehicles or items reach the Keeper sheets
# that show them. Sheets that reach no unit are reported (not a failure).
# One assembly of every book unit (plus strip volumes known only from the draft manifest).
drafts = json.loads((ROOT / "production/drafts/manifest.json").read_text())["drafts"]
books = json.loads((ROOT / "production/book-manifests.json").read_text())["issues"]
request = {k: v["units"] for k, v in books.items()}
for d in drafts.values():
    request.setdefault(f"{d['seriesId']}::{d['issueId']}", [])
for k in [k for k, v in request.items() if not v]:  # no book: every unit the assembler orders
    request[k] = wop.assemble(k, [], k.split("::")[0])["issues"][k].get("order") or []
all_series = sorted({k.split("::")[0] for k in request} | {r_["seriesId"] for r_ in keeper.values()})
with tempfile.TemporaryDirectory() as t:
    (Path(t) / "r.json").write_text(json.dumps({"issues": request, "seriesCharacters": all_series}))
    subprocess.run(["node", str(ROOT / "tools/assemble_recipes.cjs"), str(Path(t) / "r.json"), str(Path(t) / "o.json")], check=True, cwd=ROOT)
    out = json.loads((Path(t) / "o.json").read_text())
    assembled, series_blocks = out["issues"], out["characters"]
records = {}
for f in ROOT.glob("production/references/*/keeper/characters-from-released.json"):
    for e in json.loads(f.read_text())["entries"]:
        records[e["id"]] = e
unreachable, name_routed = [], []
for series in all_series:
    entries = [r_ for r_ in keeper.values() if r_["seriesId"] == series and (ROOT / r_["image"]).is_file()]
    index = wop.keeper_character_index(series, entries)
    handles = wop.character_handles(series)
    in_use = wop.settings_in_use(series_blocks.get(series, {}))
    routes = wop.keeper_routes(entries, in_use, wop.character_names(series))
    linked = routes["linked"]
    named_hits = set()
    unreachable += [(series, e["name"], why) for e, why in routes["not_shipped"]]
    for k, v in assembled.items():
        if k.split("::")[0] != series:
            continue
        for unit, u in (v.get("units") or {}).items():
            for h in u.get("characters", []):
                shows = [e for e in entries if {h, handles.get(h)} & set(e.get("characters", []))]
                if shows:
                    assert h in index and index[h] in shows, f"{k} {unit}: {h} has a Keeper sheet the builder misses"
            for sid in u.get("settings", []):
                want = [e for e in linked if sid in e["settings"]]
                assert wop.setting_references_for([sid], linked) == want, f"{k} {unit}: setting {sid}"
            named_hits |= {e["id"] for e in routes["named"] if wop.unit_names_sheet(u.get("text"), e["name"], character=wop.cast_only(e))}
    for e in entries:
        # Keeper records stay in step with the manifest for the links the builder reads.
        if e["id"] in records:
            for field in ("characters", "settings"):
                assert (records[e["id"]].get(field) or []) == (e.get(field) or []), f"{e['id']}: {field} differs from its keeper record"
    unreachable += [(series, e["name"], "no unit's text names " + repr(wop.sheet_label(e["name"])))
                    for e in routes["named"] if e["id"] not in named_hits]
    if routes["named"]:
        name_routed.append(f"  {series}: {len(named_hits)} of {len(routes['named'])} name-routed sheets reach a unit")
print("Keeper sheets routed by name match, per series:", *name_routed, sep="\n")
print(f"Keeper sheets that reach no unit ({len(unreachable)}):")
for series, name, why in unreachable:
    print(f"  {series}: {name} — {why}")

# A sheet linked to a setting no unit uses ships nowhere and is reported (Azure Reach Mangrove Walk).
mangrove = "references/keeper/setting/mangrove-walk.png"
r, m, order, names = build("azure-reach::azure-reach-s1-e02", ["AZR_S1E02_P01"])
assert mangrove not in names and mangrove not in order
assert any(x["file"] == mangrove for x in json.loads(r.stdout)["keeperNotShipped"])

# Sunforge Nico (unlinked on purpose, #835) never ships by name; the Last Drop sheets do.
r, m, order, names = build("sunforge-outlaw::sunforge-outlaw-s1-e02", ["SUN_S1E02_P01"])
assert m, r.stderr
assert "references/keeper/character/nico.png" not in names
r, m, order, names = build("sunforge-outlaw::sunforge-outlaw-s1-e01", ["SUN_S1E01_P03"])
assert m, r.stderr
assert m["units"][0]["namedReferences"] == ["references/keeper/setting/last-drop-saloon.png"], m["units"][0]["namedReferences"]
r, m, order, names = build("sunforge-outlaw::sunforge-outlaw-s1-e01", ["SUN_S1E01_P02"])
assert m, r.stderr
assert {"references/keeper/setting/last-drop-street.png", "references/keeper/setting/last-drop-back-lot.png"} <= set(
    m["units"][0]["namedReferences"]), m["units"][0]["namedReferences"]

# 9. Rex Fleet Issue 6 P04 names the Thunderbreak: both Thunderbreak plates, no other vehicle plate,
# no unrelated character sheet, never the a8939324 duplicate of thunderbreak-bridge.
r, m, order, names = build("rex-fleet::rex-fleet-i06", ["RF_I06_P04", "RF_I06_P05"])
assert m, r.stderr
units = {u["unit"]: u for u in m["units"]}
assert units["RF_I06_P04"]["namedReferences"] == ["references/keeper/vehicle/thunderbreak-encyclopedia-v2-plate.jpg",
                                                   "references/keeper/vehicle/thunderbreak-reference-plate.png"]
assert units["RF_I06_P05"]["namedReferences"] == []
assert "references/keeper/character/ella-venn.png" not in names
assert not [n for n in names if n.startswith("references/keeper/vehicle/") and "thunderbreak" not in n]
assert not any("a8939324" in n for n in names)

# 8. Stardust Issue 4 recipes name SDS_* IDs; the Keeper lists @sds.* handles.
r, m, _, _ = build("stardust-station::stardust-station-e04", ["SDS_S1E04_P01"])
assert m, r.stderr
refs = {**m["units"][0]["characterReferences"], **m["units"][0]["canonReferences"]}
assert any(v and "/keeper/character/" in v for v in refs.values()), refs
# 10. Spin-off ship plates (publisher, 12-18: RF plates no RF recipe names go in the spin-off keepers).
# Between the Beacons P21 names the Verdant Tides: its own keeper's copy attaches there and no other plate
# does; P20 gets no plate; the only other Keeper image is Jia Morgan's sheet (both units cast her, see 11);
# the Rex Fleet keeper keeps its plate.
r, m, order, names = build("rex-fleet-academy-between-beacons::rex-fleet-academy-between-beacons-i01",
                           ["RFA_BB_I01_P20", "RFA_BB_I01_P21"])
assert m, r.stderr
units = {u["unit"]: u for u in m["units"]}
verdant = "references/keeper/vehicle/verdant-tides-encyclopedia-v2-plate.jpg"
assert units["RFA_BB_I01_P21"]["namedReferences"] == [verdant], units["RFA_BB_I01_P21"]["namedReferences"]
assert units["RFA_BB_I01_P20"]["namedReferences"] == []
jia = "references/keeper/character/jia-morgan-character-sheet.png"
assert sorted(n for n in names if n.startswith("references/keeper/")) == sorted([verdant, jia])
assert not [n for n in names if n.startswith("references/") and not n.startswith("references/keeper/")]
assert keeper["rex-fleet-academy-between-beacons::vehicle::verdant-tides-encyclopedia-v2-plate"]["image"].startswith(
    "production/references/rex-fleet-academy-between-beacons/keeper/vehicle/")
assert "rex-fleet::vehicle::verdant-tides-encyclopedia-v2-plate" in keeper
# 10. DT Issue 1 P16 (PROD, 12-18): the maintenance clerk page gets neither the Opening Clerk sheet (named
# only in page-composition prose) nor the Hearing Media / Service Corridor sheet (only "service corridor").
r, m, order, names = build("division-threshold::division-threshold-s1-e01", ["DT_E001_P16"], "--regenerate")
assert m, r.stderr
assert m["units"][0]["namedReferences"] == [], m["units"][0]["namedReferences"]
assert "references/keeper/character/opening-clerk.png" not in names
assert "references/keeper/setting/hearing-media-corridor.png" not in names

# 11. A cover or a superseded draft is never a character reference or a previous page. The rule itself, on fixed
# examples, so it does not depend on which pages are being redrawn today.
page = {"issueId": "i1"}
assert wop.reference_ineligible("X_COVER", page, {}) == "cover"
assert wop.reference_ineligible("X_P01", page, {}) is None
for kind in ("redraw", "repair", "new"):
    assert wop.reference_ineligible("X_P01", page, {("i1", "X_P01"): {kind}}) == f"superseded: {kind}"
    assert wop.reference_ineligible("X_P01", page, {("i2", "X_P01"): {kind}}) is None, "another issue's page"
assert wop.reference_ineligible("X_P01", page, {("i1", "X_P01"): {"re-letter"}}) is None, "re-letter art is fine"


def eligible(refs, series, issue):
    """Every approved page among refs may be used; returns the names of those pages."""
    mine = {(d["issueId"], d["recipeId"]): d for d in drafts.values() if d["seriesId"] == series}
    sup = wop.superseded_drafts(series, mine)
    pages = [Path(f).stem for f in refs if f and "/approved/" in f]
    for n in pages:
        d = mine.get((issue, n)) or next(d for (_, u), d in mine.items() if u == n)
        assert wop.reference_ineligible(n, d, sup) is None, n
    return pages


# On current data: Ostra-9 always has a look, from the Keeper sheet or an eligible page outside the order.
ostra_units = ["DT_E001_INTRO", "DT_E001_P01", "DT_E001_P02", "DT_E001_P03", "DT_E001_P04", "DT_E001_P05", "DT_E001_P08",
               "DT_E001_P09", "DT_E001_P14", "DT_E001_P15", "DT_E001_P19", "DT_E001_P22", "DT_E001_TEASER"]
r, m, order, names = build("division-threshold::division-threshold-s1-e01", ostra_units, "--regenerate")
assert m, r.stderr
assert not any("COVER" in n for n in names), "no cover as a character reference"
for u in m["units"]:
    ref = u["characterReferences"].get("DT_Ostra9")
    assert ref, (u["unit"], "no Ostra-9 reference")
    assert ref == "references/keeper/character/ostra-9.png" or eligible([ref], "division-threshold", "division-threshold-s1-e01")
    assert Path(ref).stem not in ostra_units, (u["unit"], ref, "a page being replaced")
# A page right after a superseded one passes over it to the nearest eligible page, and the report says so.
checked = 0
for issue_key, book in books.items():
    series, issue = issue_key.split("::")
    mine = {(d["issueId"], d["recipeId"]): d for d in drafts.values() if d["seriesId"] == series}
    sup = wop.superseded_drafts(series, mine)
    pair = next(((a, b) for a, b in zip(book["units"], book["units"][1:])
                 if (issue, a) in sup and (issue, b) in mine and "COVER" not in a
                 and wop.reference_ineligible(a, mine[(issue, a)], sup)), None)
    if not pair:
        continue
    before, unit = pair
    r, m, order, names = build(issue_key, [unit], "--regenerate")
    assert m, r.stderr
    u = m["units"][0]
    assert u["previousApprovedUnit"] != before, (unit, before)
    eligible([*u["characterReferences"].values(), u["previousApproved"]], series, issue)
    skipped = [x["skipped"] for x in json.loads(r.stdout)["previousPageIneligible"] if x["unit"] == unit]
    assert skipped and skipped[0][0].startswith(f"{before} (superseded: "), (unit, skipped)
    checked += 1
print(f"Superseded previous page passed over in {checked} issues")
# 12. Spin-off character sheets (publisher, 12-18: "yes do the character sheets"). Full Performance and
# Between the Beacons cast Rex Fleet characters: each unit gets exactly its cast's sheets, from its own keeper.
for issue, unit, series, cast in [
        ("rex-fleet-full-performance::rex-fleet-full-performance-i02", "RFFP_I02_P016", "rex-fleet-full-performance",
         {"@starsplit.jex.marrin", "@starsplit.halev", "@starsplit.naomi.sol", "@starsplit.paul.secundo"}),
        ("rex-fleet-academy-between-beacons::rex-fleet-academy-between-beacons-i01", "RFA_BB_I01_P02",
         "rex-fleet-academy-between-beacons", {"C_jia_morgan"})]:
    r, m, order, names = build(issue, [unit])
    assert m, r.stderr
    handles = wop.character_handles(series)
    own = [e for e in keeper.values() if e["seriesId"] == series and {*cast, *map(handles.get, cast)} & set(e.get("characters", []))]
    assert len(own) == len(cast), (unit, [e["id"] for e in own])
    want = {f"references/keeper/character/{Path(e['image']).name}" for e in own}
    assert {n for n in names if n.startswith("references/keeper/")} == want, (unit, sorted(names))
    assert {k["file"] for k in m["keeper"]} == want
print("Work-order package setting references and previous-page skip: ok")
