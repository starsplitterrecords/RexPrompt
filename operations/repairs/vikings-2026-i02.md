# Vikings 2026 Issue 2: repair items

## 1. Credits and rights page needed (art page)

- **Raised:** 2026-11-30, by WEB, from the publisher's call that Issue 2 needs a credits and rights page like Issue 1's.
- **Release candidate:** StarSplitterVisions PR #165 (`release/vikings-2026-issue-02-candidate`, draft). The PR description has the same note.
- **Status:** the recipe is in; the page still has to be drawn and approved. WEB will not make or invent this art.
- **Recipe:** `VIK_S1E02_CR02` in `data/shows/vikings-2026-s1/pages_i02.json`, added 2026-12-23. The publisher decided on 2026-12-18: footer "PAGE CR-02", the checkboxes as drafted in `operations/credits-pages/proposal.md`, the inset is the last panel of P22, and the page goes before the P23 teaser. The recipe replaces the draft text and the open questions below, which are kept as history.

### How Issue 1 does it

Issue 1's credits and rights page is an image page in the issue. It is the last reader page and the last PDF page (`sites/visions/public/images/pages/vikings-2026/issue-01/page-026.jpg`, released in "Release complete Vikings 2026 Issue 01"). It is a scripted RexPrompt unit, `VIK_S1I01_P18` (`pageKind: closing-editorial`, in `data/shows/vikings-2026-s1/pages_i01_reordered.json` and `issue_01_reordered_script.md`). It is a lettered municipal-form page ("Department of Temporal Integration, form DTI-CR-26") with an inset that reproduces a story panel and is labeled FILED EVIDENCE / CLOSING SCENE. The site and PDF have no separate credits metadata or generated text page.

Issue 2 has no matching unit. `production/issue-structure.json` lists P01 cover, P02 opening editorial and P23 teaser for `vikings-2026-s1-e02`, and no closing editorial.

### Text for the Issue 2 page

This is copied from the **released** Issue 1 page. Only the issue title and number are changed (marked with `*`). Line breaks follow Issue 1.

```text
CITY OF NEW YORK
DEPARTMENT OF TEMPORAL INTEGRATION
CASE RECORD AND CREATIVE DISPOSITION
CLOSING FILE / ISSUE TWO                                  *
FORM DTI-CR-26
REV. 2026

CASE / PUBLICATION
VIKINGS 2026 - ISSUE #2                                   *

DISPOSITION
TEMPORARILY CLOSED / CONTINUING

CREATIVE RECORD
ORIGINAL CONCEPTION, WRITING, PLANNING,
LAYOUT, ART DIRECTION, LETTERING AND EXECUTION
J. HINES
STAR SPLITTER VISIONS
Various tools were used in the development of this work, including large language models and generative art, coordinated through in-house software developed by Star Splitter Visions.
HUMAN DIRECTED. AI ASSISTED.
MADE WITH INTENTION AND CARE.

FILED EVIDENCE / CLOSING SCENE

FINAL STATUS REVIEW
[x] TEMPORAL ARRIVALS ACCOUNTED FOR
[ ] PAPERWORK COMPLETE
[ ] PROPERTY DAMAGE RESOLVED
[ ] STORY CONCLUDED

ADMINISTRATIVE NOTE
LOOK FOR ISSUE #3.                                        *
THE FILE REMAINS ACTIVE.

READER CORRESPONDENCE
STARSPLITTERRECORDS@
OUTLOOK.COM

CASE CONTINUES

ALL RIGHTS RESERVED (C) 2026 STAR SPLITTER VISIONS
THIS IS AN INDEPENDENT COMIC. ANY SIMILARITY TO REAL PERSONS, LIVING OR DEAD, OR TO ACTUAL EVENTS, IS PURELY COINCIDENTAL.

DEPARTMENT COPY / RETAIN WITH CASE FILE
PAGE CR-01
```

### Open questions for the publisher

1. **Inset:** which Issue 2 panel goes in the FILED EVIDENCE / CLOSING SCENE inset? Issue 1 used its page-15 scene with Bjorn.
2. **Checkboxes:** the RexPrompt script for Issue 1 (`VIK_S1I01_P18`) lists different items from the released page: "HOUSING PLACEMENT COMPLETED" and "INTAKE ACKNOWLEDGEMENT RECORDED", with the second one checked. The text above copies the released page. Keep it, or adjust it for Issue 2?
3. **Position:** Issue 1's page is the last page. Should Issue 2's page go after the P23 teaser (page 24 of 24) or before it?
4. **Page label:** keep "PAGE CR-01", or use CR-02?

### Route

1. WR adds an Issue 2 closing-editorial unit (VIK_S1E02, credits).
2. IMG produces the page.
3. The publisher approves it.
4. WEB adds the approved image to PR #165 as a reader page and rebuilds the Issue 2 PDF.
