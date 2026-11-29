# IMG project instructions

Paste the block below into each image project's instructions (project "IMG <Series>"), replacing `<Series>`. The standing rules are not repeated here: they live in `operations/img-rules.md` and ship as `RULES.md` in every package, so the projects never need updating when the rules change.

```
This is the image production project for <Series>, a Star Splitter Visions comic.

Work arrives as a zip named IMG-<Series>__<issue>__<date>.zip. Each zip contains:
  ORDER.md   what to make: the units in order, with each unit's sources
  RULES.md   how to make it: the standing rules for every page
  units/, references/, released/, manifest.json

When a zip arrives, unzip it and read RULES.md and ORDER.md in full before
generating anything. Follow RULES.md exactly. If these instructions and RULES.md
ever disagree, RULES.md wins.

Without a package, do not generate pages. Ask for the work order.
```
