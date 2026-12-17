# Rex Fleet visual references

`keeper/` holds the Rex Fleet Keeper references. Each registered one is listed in `production/references/reference-keeper-manifest.json` and in `keeper/characters-from-released.json`. See `production/references/REFERENCE_KEEPER.md` for the contract.

## Unassigned keepers

These files are kept in the repository but are not registered in the manifest, so no work-order package or recipe uses them. A Keeper entry with no `settings` goes to every package in the series, so it can't be held back that way. To bring one back, register it again with the setting the publisher chooses.

### Navy-and-gold Admiralty sheet

- File: `keeper/setting/core-admiralty-chamber-navy-unassigned.png` (SHA-256 `a5f3849200011395d62a075da7e65dee7948b4c826544fd511affb7c4aec0d2a`). It was registered as `rex-fleet::setting::core-admiralty-chamber` at `keeper/setting/core-admiralty-chamber.png`.
- Source: publisher upload `506a5c5a-Rex-Fleet-New-References-04-A` (`RF_Core_Admiralty_Chamber.png`). It was ingested on 2026-12-17 with `settings: ["RF_Core_Admiralty_Chamber"]` (publisher: "ingest the recommended accepts").
- Shows deep-navy walls between gold-fluted columns and a dark polished floor with gold inlay. Daylight comes through tall arched windows onto pale spires, and there are gold wall sconces. A long curved route table has a dark inlaid top, green-and-gold lanes, gold markers and a red zone, and navy high-backed chairs stand around it. A gold compass star sits on a navy panel above the center chair, and guards stand at gold doors.
- Why it was withdrawn: on 2026-12-17 the publisher chose to "keep the marble version" for `RF_Core_Admiralty_Chamber`. That is the white-gray marble chamber released in Rex Fleet Issue 1 (RF_I01_P16 and P17). This sheet is not that room.
- Status: unassigned. The publisher asked: "I rather like the navy version also, is it useful somewhere else?" COS and the publisher will decide where it goes. Don't attach it to a setting until they do.
