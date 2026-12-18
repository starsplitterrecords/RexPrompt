#!/usr/bin/env python3
"""Work-order packages: Keeper setting references go to the units whose setting they name,
references without settings[] stay series-wide, and --skip-previous-page withholds the
previous approved page per unit or for the whole package. Recipe character IDs reach the
Keeper sheet of their characters.json handle (Division Threshold)."""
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
        return r, json.loads(z.read("manifest.json")), z.read("ORDER.md").decode(), set(z.namelist())


# 1. Selection logic.
a = {"file": "a", "characters": [], "settings": ["S_x"]}
b = {"file": "b", "characters": [], "settings": ["S_y", "S_x__c05"]}
c = {"file": "c", "characters": ["C_1"]}
d = {"file": "d", "characters": [], "settings": []}
series_wide, linked = wop.setting_reference_split([a, b, c, d])
assert series_wide == [c, d], "entries with no or empty settings[] stay series-wide"
assert linked == [a, b]
assert wop.setting_references_for(["S_x"], linked) == [a]
assert wop.setting_references_for(["S_x__c05"], linked) == [b]
assert wop.setting_references_for(["S_z"], linked) == []
assert wop.setting_references_for([], linked) == []
# A link that no unit of the series uses yet falls back to series-wide.
series_wide, linked = wop.setting_reference_split([a, b, c, d], {"S_x"})
assert series_wide == [b, c, d] and linked == [a]
assert wop.settings_in_use({"s::i": {"settings": {"U1": ["S_x"], "U2": []}}, "s::j": {"error": "x"}}) == {"S_x"}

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
assert sum(1 for r_ in lt if not r_.get("settings")) == sum(1 for k in m["keeper"] if "settings" not in k)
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

# 4. A series with no settings[] keeps every Keeper reference series-wide, as before.
ss = [r_ for r_ in keeper.values() if r_["seriesId"] == "vikings-2026" and (ROOT / r_["image"]).is_file()]
assert ss and not any(r_.get("settings") for r_ in ss)
r, m, order, names = build("vikings-2026::vikings-2026-s1-e04", ["VIK_S1E04_P01"])
assert m, r.stderr
assert sorted(k["file"] for k in m["keeper"]) == sorted(
    f"references/keeper/{r_['type']}/{Path(r_['image']).name}" for r_ in ss), "every Keeper reference is attached"
assert all("settings" not in k for k in m["keeper"])
assert all(u["settingReferences"] == [] for u in m["units"])
assert "Setting reference" not in order and "Previous approved page: withheld" not in order

# 5. Azure Reach setting references (keeper ingest 55470fa6) are linked per unit, not series-wide.
ar = [r_ for r_ in keeper.values() if r_["seriesId"] == "azure-reach"]
_, ar_linked = wop.setting_reference_split(ar)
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
# 7. Every series: each unit's characters and settings reach the Keeper sheets that show them, and
# every Keeper sheet reaches at least one unit (a setting link no unit uses falls back to series-wide).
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
unreachable = []
for series in all_series:
    entries = [r_ for r_ in keeper.values() if r_["seriesId"] == series and (ROOT / r_["image"]).is_file()]
    index = wop.keeper_character_index(series, entries)
    handles = wop.character_handles(series)
    in_use = wop.settings_in_use(series_blocks.get(series, {}))
    series_wide, linked = wop.setting_reference_split(entries, in_use)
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
    for e in entries:
        # Keeper records stay in step with the manifest for the links the builder reads.
        if e["id"] in records:
            for field in ("characters", "settings"):
                assert (records[e["id"]].get(field) or []) == (e.get(field) or []), f"{e['id']}: {field} differs from its keeper record"
        if e not in series_wide and not set(e["settings"]) & in_use:
            unreachable.append(e["id"])
assert not unreachable, "Keeper sheets that reach no unit: " + ", ".join(unreachable)

# A sheet linked to a setting no unit uses yet ships series-wide (Azure Reach Mangrove Walk, 12-15 ingest).
r, m, order, names = build("azure-reach::azure-reach-s1-e02", ["AZR_S1E02_P01"])
mangrove = "references/keeper/setting/mangrove-walk.png"
assert mangrove in names and any(k["file"] == mangrove and "settings" not in k for k in m["keeper"])
assert mangrove in order.split("## Series references", 1)[1]

# 8. Stardust Issue 4 recipes name SDS_* IDs; the Keeper lists @sds.* handles.
r, m, _, _ = build("stardust-station::stardust-station-e04", ["SDS_S1E04_P01"])
assert m, r.stderr
refs = {**m["units"][0]["characterReferences"], **m["units"][0]["canonReferences"]}
assert any(v and "/keeper/character/" in v for v in refs.values()), refs
print("Work-order package setting references and previous-page skip: ok")
