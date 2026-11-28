# Azure Reach Issue 1: lettering write-back proposal (WR)

- Book: `azure-reach::azure-reach-s1`, Issue 1 "Sea Turtle Thursdays" (released on Visions). Units in scope: the 22 interior pages `AZR_S1E01_P01` to `P22`. The cover and editorial units have no released lettered counterpart in this comparison.
- Authority: the publisher's decision **Option B** (2026-11-28). WR drafts and the publisher approves. **Nothing in this document has been compiled into the recipes.** No data, image or ledger file was edited.
- Canon: the released pages `sites/visions/public/images/pages/azure-reach/issue-01/page-001…022.jpg` in StarSplitterVisions, read only. QA (§3.6 of `operations/qa/2026-11-28-azure-reach-i01-mastering.md`) showed that the approved drafts in `production/drafts/azure-reach/azure-reach-s1/` are pixel-derived from these pages, with identical lettering. The drafts were therefore not read separately. P11, whose draft is truncated, was read in full from the released page.
- Recipe baseline: `origin/main` at `4b087b0`. Assembled with the browser assembler from `index.html` (the `SHOW_MANIFEST` … `safeFilePart(` slice, `loadShow` + `assembleScene(..., {includeManual:false})`) over the six gzip-base64 overlays. The assembled output is byte-identical to QA's assembly at `7858fe8`. Dialogue lives in `dialogueInline` (fields `speaker`, `handle`, `text`, optional `subtext`) of each page record in `data/shows/azure-reach-s1/encoded/pages_e01_*.json.gzb64`. This show uses the original panel mode: there are no `dialogueIndices` or `Panel N` subtexts, so the order of `dialogueInline` is the lettering order.
- Method: every balloon, caption and mouthed line on the 22 released pages was read by eye from 1.4x crops, with 2x zooms where text or a tail was in doubt. No OCR was available. Each line was compared with the assembled `[DIALOGUE]`. Panel numbers refer to the released art, reading order left to right and top to bottom.

## 1. Summary

Each row below is one lettered line or one recipe line, so a single page defect can produce several rows.

| Classification | Rows | Meaning |
|---|---|---|
| **ADOPT** | 113 | Write the released text back so the recipe matches published canon. |
| **FIX-ART** | 23 | Clear error in the released art. The recipe stays as written. Fixing the art means a re-release. P18 accounts for 19 of these rows. |
| **ASK** | 18 | The publisher must decide (§5). |

Per unit (ADOPT / FIX-ART / ASK):

| Unit | ADOPT | FIX-ART | ASK | Note |
|---|---|---|---|---|
| P01 | 0 | 0 | 1 | Text exact; caption label only |
| P02 | 1 | 0 | 1 |  |
| P03 | 24 | 0 | 0 | Whole page from a different script |
| P04 | 3 | 1 | 0 |  |
| P05 | 4 | 0 | 1 |  |
| P06 | 0 | 0 | 0 | Exact match |
| P07 | 2 | 0 | 0 |  |
| P08 | 5 | 0 | 4 |  |
| P09 | 2 | 0 | 0 |  |
| P10 | 3 | 1 | 1 |  |
| P11 | 13 | 0 | 1 |  |
| P12 | 0 | 0 | 0 | Exact match |
| P13 | 10 | 0 | 1 |  |
| P14 | 12 | 0 | 0 |  |
| P15 | 5 | 0 | 0 |  |
| P16 | 2 | 0 | 1 |  |
| P17 | 6 | 0 | 0 |  |
| P18 | 0 | 19 | 0 | Wrong page (duplicate of P15) |
| P19 | 6 | 0 | 4 |  |
| P20 | 6 | 0 | 0 |  |
| P21 | 8 | 2 | 0 | Speaker labels in every balloon; one misattribution |
| P22 | 1 | 0 | 3 |  |

Main findings:

- **P06 and P12 match the recipe word for word. P01 matches apart from the caption label.** The other pages diverge in the ways QA reported. The differences read as deliberate punch-ups made at generation time: sharper rewrites of existing beats, added button lines, and a running "One of us." gag across P03, P08, P20 and P22. In most cases they agree with the recipe's own `panelPlan` wording better than its `dialogueInline` does (P05 "sponsor placard", P09 "Yes." off-panel, P14 "cleared for public use", P16 "bodies keep moving", P20 "Never.").
- **P03** was lettered from a different version of the scene. Julian cannot say "Thursdays", and Maya offers "Sea Turtle Tuesdays. Easier to say. Same turtle." The proposal replaces all 5 recipe lines with the 19 released lines. Later pages depend on this version: P15 "Don't reward pronunciation." pays it off.
- **FIX-ART rows**: P04 "The event has not happened." is joined to Kyler's balloon. P10 has the typo "REFAAMES". P18 is the wrong page. P21 has speaker labels in every balloon, and "That is how models begin." is attributed to Beatrice. In each case the recipe already holds the correct version and stays unchanged.
- Applying every ADOPT edit takes the 22 recipes from 211 to 283 dialogue lines. As a mechanical check only, the proposed arrays were applied to a scratch copy outside the repository, re-encoded and assembled with the real assembler. All 25 units assembled without error. Nothing was written to `data/`.

## 2. Per-unit tables

Columns: row ID; released panel; kind; recipe line (index, speaker, text); released line (speaker, text); classification; reason. Lines that match exactly in text and speaker are omitted.

### AZR_S1E01_P01

| ID | Panel | Kind | Recipe (idx) speaker: text | Released speaker: text | Class | Reason |
|---|---|---|---|---|---|---|
| AZR-I01-WB-001 | 1 | format | [0] Maya: Out front, Azure Reach looks effortless. (CAPTION / MAYA) | Maya (caption): MAYA: "OUT FRONT, AZURE REACH LOOKS EFFORTLESS." | **ASK** | Caption box prints a speaker label and quotation marks; recipe attributes the caption by subtext only, and the issue's other Maya captions (P02, P16, P22) carry no label. Text itself is exact. |

### AZR_S1E01_P02

| ID | Panel | Kind | Recipe (idx) speaker: text | Released speaker: text | Class | Reason |
|---|---|---|---|---|---|---|
| AZR-I01-WB-002 | 4 | lettered, no recipe line | — | Sal: Yes. | **ADOPT** | Released canon adds Sal's deadpan agreement; speaker unambiguous. |
| AZR-I01-WB-003 | 5 | order/placement | [8] Maya: The turtles are fine. | unseen (voice over habitat cam): The turtles are fine. / Turtles have boundaries. / Humans remain the weak link. | **ASK** | Text exact, but these three lines (D8-D10) are lettered in the habitat-cam panel 5 with tails toward unnamed seated operators, and come before the "Plush drop?" exchange (D6-D7, panel 6). Recipe order puts plush drop first and gives the lines to Maya/Sal/Maya. |

### AZR_S1E01_P03

| ID | Panel | Kind | Recipe (idx) speaker: text | Released speaker: text | Class | Reason |
|---|---|---|---|---|---|---|
| AZR-I01-WB-004 | — | recipe line missing from art | [0] Julian: The program is currently listed for Thursdays. | — (not lettered) | **ADOPT** | Released P03 is a different scene (Julian cannot pronounce "Thursdays"; Maya offers Tuesdays); none of the 5 recipe lines is lettered. |
| AZR-I01-WB-005 | — | recipe line missing from art | [1] Maya: The care schedule gives us a quiet window on Tuesdays. | — (not lettered) | **ADOPT** | Released P03 is a different scene (Julian cannot pronounce "Thursdays"; Maya offers Tuesdays); none of the 5 recipe lines is lettered. |
| AZR-I01-WB-006 | — | recipe line missing from art | [2] Maya: Then let’s call it Sea Turtle Tuesdays. The turtles and care plan stay the same. | — (not lettered) | **ADOPT** | Released P03 is a different scene (Julian cannot pronounce "Thursdays"; Maya offers Tuesdays); none of the 5 recipe lines is lettered. |
| AZR-I01-WB-007 | — | recipe line missing from art | [3] Fleur: I’ll update the banner and guest schedule. | — (not lettered) | **ADOPT** | Released P03 is a different scene (Julian cannot pronounce "Thursdays"; Maya offers Tuesdays); none of the 5 recipe lines is lettered. |
| AZR-I01-WB-008 | — | recipe line missing from art | [4] Kyler: Guests will remember Tuesdays. | — (not lettered) | **ADOPT** | Released P03 is a different scene (Julian cannot pronounce "Thursdays"; Maya offers Tuesdays); none of the 5 recipe lines is lettered. |
| AZR-I01-WB-009 | 1 | lettered, no recipe line | — | Julian: Today, Azure Reach invites you into something ancient, luminous, and— | **ADOPT** | Released P03 script line (pronunciation-gag version of the renaming beat). |
| AZR-I01-WB-010 | 2 | lettered, no recipe line | — | Julian: Sea thurtle thurs— | **ADOPT** | Released P03 script line (pronunciation-gag version of the renaming beat). |
| AZR-I01-WB-011 | 3 | lettered, no recipe line | — | Julian: Sea turtle thirs— | **ADOPT** | Released P03 script line (pronunciation-gag version of the renaming beat). |
| AZR-I01-WB-012 | 4 | lettered, no recipe line | — | Fleur: Sea Turtle Thursdays. | **ADOPT** | Released P03 script line (pronunciation-gag version of the renaming beat). |
| AZR-I01-WB-013 | 5 | lettered, no recipe line | — | Julian: I know the words. | **ADOPT** | Released P03 script line (pronunciation-gag version of the renaming beat). |
| AZR-I01-WB-014 | 6 | lettered, no recipe line | — | Fleur: The words are suing you. | **ADOPT** | Released P03 script line (pronunciation-gag version of the renaming beat). |
| AZR-I01-WB-015 | 7 | lettered, no recipe line | — | Julian: Sea Turtle Thurthdays. | **ADOPT** | Released P03 script line (pronunciation-gag version of the renaming beat). |
| AZR-I01-WB-016 | 8 | lettered, no recipe line | — | Kyler: Honestly, the struggle makes it more authentic. | **ADOPT** | Released P03 script line (pronunciation-gag version of the renaming beat). |
| AZR-I01-WB-017 | 9 | lettered, no recipe line | — | Fleur: Never lead with that sentence. | **ADOPT** | Released P03 script line (pronunciation-gag version of the renaming beat). |
| AZR-I01-WB-018 | 10 | lettered, no recipe line | — | Maya: Tuesdays. | **ADOPT** | Released P03 script line (pronunciation-gag version of the renaming beat). |
| AZR-I01-WB-019 | 10 | lettered, no recipe line | — | Maya: Sea Turtle Tuesdays. Easier to say. Same turtle. | **ADOPT** | Released P03 script line (pronunciation-gag version of the renaming beat). |
| AZR-I01-WB-020 | 11 | lettered, no recipe line | — | Julian: Oh. | **ADOPT** | Released P03 script line (pronunciation-gag version of the renaming beat). |
| AZR-I01-WB-021 | 12 | lettered, no recipe line | — | Fleur: That is much better. | **ADOPT** | Released P03 script line (pronunciation-gag version of the renaming beat). |
| AZR-I01-WB-022 | 13 | lettered, no recipe line | — | Kyler: Clean. Memorable. Moves. | **ADOPT** | Released P03 script line (pronunciation-gag version of the renaming beat). |
| AZR-I01-WB-023 | 14 | lettered, no recipe line | — | Julian: See? She’s good at this. | **ADOPT** | Released P03 script line (pronunciation-gag version of the renaming beat). |
| AZR-I01-WB-024 | 15 | lettered, no recipe line | — | Fleur: One of us. | **ADOPT** | Released P03 script line (pronunciation-gag version of the renaming beat). |
| AZR-I01-WB-025 | 15 | lettered, no recipe line | — | Kyler: One of us. | **ADOPT** | Released P03 script line (pronunciation-gag version of the renaming beat). |
| AZR-I01-WB-026 | 15 | lettered, no recipe line | — | Maya: No. | **ADOPT** | Released P03 script line (pronunciation-gag version of the renaming beat). |
| AZR-I01-WB-027 | 16 | lettered, no recipe line | — | Maya: It is better. | **ADOPT** | Released P03 script line (pronunciation-gag version of the renaming beat). |

### AZR_S1E01_P04

| ID | Panel | Kind | Recipe (idx) speaker: text | Released speaker: text | Class | Reason |
|---|---|---|---|---|---|---|
| AZR-I01-WB-028 | 3 | changed | [5] Julian: We make the guest takeaway bigger without adding animal contact. | Julian: We amplify the meaning, not the animals. | **ADOPT** | Released rewrite; same speaker and beat (Julian's meaning language). |
| AZR-I01-WB-029 | 3 | changed | [6] Sal: Whatever that means, keep people off the care path. | Sal: That sentence is wearing a scarf indoors. | **ADOPT** | Released rewrite; same speaker and beat (Sal punctures Julian). |
| AZR-I01-WB-030 | — | recipe line missing from art | [7] Kyler: The hashtag is moving. | — (not lettered) | **ADOPT** | Not lettered; the hashtag tablet carries the beat visually. Released canon omits the line. |
| AZR-I01-WB-031 | 4 | speaker/tail | [8] Maya: The event has not happened. | Kyler (balloon linked to Kyler's "That’s usually best for the hashtag."): The event has not happened. | **FIX-ART** | Text exact, but the balloon is joined by a connector to Kyler's balloon in a panel where Maya does not appear, so it reads as Kyler's line. Recipe speaker (Maya) stays. |

### AZR_S1E01_P05

| ID | Panel | Kind | Recipe (idx) speaker: text | Released speaker: text | Class | Reason |
|---|---|---|---|---|---|---|
| AZR-I01-WB-032 | — | recipe line missing from art | [1] Maya: How early? | — (not lettered) | **ADOPT** | Not lettered; Beatrice's "Twelve minutes..." follows directly in released canon. |
| AZR-I01-WB-033 | 5 | changed | [8] Beatrice: I cannot put 'less public, less moment' in front of the sponsor. | Beatrice: That is not a sentence I can put on a sponsor placard. | **ADOPT** | Released rewrite; matches panelPlan 5 wording ("cannot put that answer on a sponsor placard"). |
| AZR-I01-WB-034 | 5 | lettered, no recipe line | — | unclear: tail points to Fleur; Maya is not in the panel: No. | **ASK** | panelPlan 6 says Maya kills the name; in the art the tail lands on Fleur. Maya off-panel, Fleur as drawn, or an art fix? |
| AZR-I01-WB-035 | 6 | lettered, no recipe line | — | Beatrice: Later. | **ADOPT** | Lettered; matches panelPlan 6 ("Beatrice says later"). |
| AZR-I01-WB-036 | 6 | lettered, no recipe line | — | Maya: Also no later. | **ADOPT** | Lettered; speaker unambiguous. Placed after "Later." for sense (the two balloons sit side by side). |

### AZR_S1E01_P06

All recipe lines are lettered exactly, with the speakers the recipe gives. No write-back is needed.

### AZR_S1E01_P07

| ID | Panel | Kind | Recipe (idx) speaker: text | Released speaker: text | Class | Reason |
|---|---|---|---|---|---|---|
| AZR-I01-WB-037 | 1 | lettered, no recipe line | — | Sal: Yes. | **ADOPT** | Released canon adds Sal's one-word agreements (balloons alternate Maya/Sal). |
| AZR-I01-WB-038 | 1 | lettered, no recipe line | — | Sal: Yes. | **ADOPT** | As above. |

### AZR_S1E01_P08

| ID | Panel | Kind | Recipe (idx) speaker: text | Released speaker: text | Class | Reason |
|---|---|---|---|---|---|---|
| AZR-I01-WB-039 | 1 | changed | [0] Julian: Sea Turtle Thursdays invites guests to slow down. | Julian: Sea Turtle Thursdays is not just a program. It is a weekly invitation to slow down— | **ADOPT** | Released rewrite; Julian's rehearsal line is interrupted mid-sentence. |
| AZR-I01-WB-040 | 2 | lettered, no recipe line | — | unclear: tail drops toward Julian/Fleur: Still hate it. | **ASK** | Who says it: Maya (about the name) or Fleur? |
| AZR-I01-WB-041 | 2 | lettered, no recipe line | — | unclear: tail drops toward Fleur/Kyler: Commit to the consonants. | **ASK** | Who says it: Fleur (coaching Julian's delivery, echoing P03) or Kyler? |
| AZR-I01-WB-042 | 3 | lettered, no recipe line | — | unclear: tail drops toward Julian/Fleur; logically Maya: It blocks the door. | **ASK** | Logically Maya's rejoinder to "It frames the habitat."; the tail does not show it. |
| AZR-I01-WB-043 | 3 | lettered, no recipe line | — | unclear: tail drops toward Fleur/Kyler: Both statements are visually true. | **ASK** | Fleur or Kyler? |
| AZR-I01-WB-044 | 4 | balloon style | [5] Sal: The sponsor wall will grow. (off-panel) | Sal (in panel, on the right): The sponsor wall will grow. | **ADOPT** | Text exact; Sal is drawn in the panel, so the recipe subtext "off-panel" does not match canon. |
| AZR-I01-WB-045 | 5 | lettered, no recipe line | — | Maya: Good. | **ADOPT** | Tail goes to Maya (drawn twice in this panel; see art notes). |
| AZR-I01-WB-046 | 6 | lettered, no recipe line | — | Fleur: See? One of us. | **ADOPT** | Running "One of us" gag; tail to Fleur. |
| AZR-I01-WB-047 | 6 | lettered, no recipe line | — | Maya: Stop saying that. | **ADOPT** | Tail to Maya. |

### AZR_S1E01_P09

| ID | Panel | Kind | Recipe (idx) speaker: text | Released speaker: text | Class | Reason |
|---|---|---|---|---|---|---|
| AZR-I01-WB-048 | 1 | lettered, no recipe line | — | Sponsor Rep: Love that. | **ADOPT** | Lettered sponsor reaction; tail to the sponsor rep. |
| AZR-I01-WB-049 | 5 | lettered, no recipe line | — | Julian: Yes. (off-panel) | **ADOPT** | Off-panel burst; matches panelPlan 5 ("Julian answers yes from off-panel"). |

### AZR_S1E01_P10

| ID | Panel | Kind | Recipe (idx) speaker: text | Released speaker: text | Class | Reason |
|---|---|---|---|---|---|---|
| AZR-I01-WB-050 | 1 | lettered, no recipe line | — | Beatrice: Yes. | **ADOPT** | Lettered; tail to Beatrice. |
| AZR-I01-WB-051 | 2 | speaker/tail | [1] Julian: But it’s actually a choreography of care. | Fleur? (tail points to Fleur; Julian is not in panel 2): But it’s actually a choreography of care. | **ASK** | Text exact. Keep Julian (art lettering error) or reassign to Fleur as drawn? |
| AZR-I01-WB-052 | 2 | lettered, no recipe line | — | Beatrice: That’s lovely. | **ADOPT** | Lettered; tail to Beatrice. |
| AZR-I01-WB-053 | 4 | changed | [6] Beatrice: The team protects care through choreography. | Beatrice: Yes. Exactly. Choreography of care. | **ADOPT** | Released rewrite; same speaker and beat (Beatrice adopts the phrase). |
| AZR-I01-WB-054 | 6 | typo in art | [9] Julian: Counteroffer: live segment before the quiet window, sponsor stop six feet back, Fleur reframes the space, Pip resets guests, Sal pretends he was asked before moving the carpet. | Julian: Counteroffer: ... Fleur refaames the space, ... | **FIX-ART** | Typo in the released art ("REFAAMES"). Recipe "reframes" is correct and stays. |

### AZR_S1E01_P11

| ID | Panel | Kind | Recipe (idx) speaker: text | Released speaker: text | Class | Reason |
|---|---|---|---|---|---|---|
| AZR-I01-WB-055 | 1 | changed | [0] Maya: Turtles stay on schedule. Quiet window stays quiet. Guests see a feeding session, not a release. | Maya: Turtles stay on schedule. Quiet window stays quiet. Guests get a clearer version of what this is. | **ADOPT** | Released rewrite; first two sentences identical. |
| AZR-I01-WB-056 | 2 | changed | [1] Pip: Give me something I can tell the guests: no touching, no release, no adoption, and this is still worth their parking fee. | Pip: I need one sentence that means no touching, no release, no adoption, and this is still worth their parking fee. | **ADOPT** | Released rewrite; same content, sets up "Care, not contact." |
| AZR-I01-WB-057 | 2 | lettered, no recipe line | — | Julian: Strong. | **ADOPT** | Tail to Julian. |
| AZR-I01-WB-058 | 2 | lettered, no recipe line | — | unclear: tail points to Fleur: Good. Severe, but good. | **ASK** | Fleur praising her own line reads oddly; Pip or Beatrice may be meant. |
| AZR-I01-WB-059 | 3 | changed | [7] Maya: Sal clears the path. Pip resets guests. Fleur fixes the space. Beatrice holds sponsors. | Maya: Sal clears the path. Pip resets guests. Fleur fixes the space. Beatrice holds sponsors. Julian says only true things. | **ADOPT** | Released line extends the recipe line with the Julian assignment. |
| AZR-I01-WB-060 | 3 | changed | [8] Julian: A quiet feeding session still takes time and care. | Julian: I often say emotionally true things. | **ADOPT** | Released replaces the feeding-session line with Julian's reply to his assignment. |
| AZR-I01-WB-061 | 3 | lettered, no recipe line | — | Maya: Today we’re using regular true. | **ADOPT** | Lettered; tail to Maya. |
| AZR-I01-WB-062 | — | recipe line missing from art | [9] Maya: Put boundary signs at both entrances. | — (not lettered) | **ADOPT** | Not lettered; replaced by the boundary-content exchange. |
| AZR-I01-WB-063 | — | recipe line missing from art | [10] Maya: Keep guests on the public side; staff need the full care path. | — (not lettered) | **ADOPT** | Not lettered; replaced by the boundary-content exchange. |
| AZR-I01-WB-064 | 4 | lettered, no recipe line | — | Kyler: Can I capture boundary content? | **ADOPT** | Matches panelPlan 5 (Kyler asks to film boundary content). |
| AZR-I01-WB-065 | 4 | lettered, no recipe line | — | Maya: No. | **ADOPT** | Tail to Maya. |
| AZR-I01-WB-066 | 4 | lettered, no recipe line | — | Fleur: Maybe. | **ADOPT** | Tail to Fleur. |
| AZR-I01-WB-067 | 4 | lettered, no recipe line | — | Julian: Tiny maybe. | **ADOPT** | Tail to Julian. |
| AZR-I01-WB-068 | 5 | lettered, no recipe line | — | Maya: Everyone stop being a maybe. | **ADOPT** | Maya closes the page. |

### AZR_S1E01_P12

All recipe lines are lettered exactly, with the speakers the recipe gives. No write-back is needed.

### AZR_S1E01_P13

| ID | Panel | Kind | Recipe (idx) speaker: text | Released speaker: text | Class | Reason |
|---|---|---|---|---|---|---|
| AZR-I01-WB-069 | 1 | lettered, no recipe line | — | Staffer: “Quiet window begins” or “respectful viewing”? | **ADOPT** | Lettered; tail to the staffer. |
| AZR-I01-WB-070 | 2 | lettered, no recipe line | — | Fleur: Respectful viewing. Quiet window sounds like a daycare ghost story. | **ADOPT** | Tail to Fleur; sets up the RESPECTFUL VIEWING sign in the recipe panelPlan. |
| AZR-I01-WB-071 | 2 | lettered, no recipe line | — | Maya: This is good. | **ADOPT** | Tail to Maya. |
| AZR-I01-WB-072 | 3 | lettered, no recipe line | — | Fleur: Try again with warmth. | **ADOPT** | Tail to Fleur. |
| AZR-I01-WB-073 | 3 | lettered, no recipe line | — | Maya: No. | **ADOPT** | Tail to Maya. |
| AZR-I01-WB-074 | 3 | lettered, no recipe line | — | unclear: tail points to Maya; logically Fleur: Then I accept the cold version. | **ASK** | Reads as Fleur's answer to Maya's "No.", but the tail lands on Maya. |
| AZR-I01-WB-075 | 4 | lettered, no recipe line | — | Fleur: That moves. | **ADOPT** | Tail to Fleur. |
| AZR-I01-WB-076 | 4 | lettered, no recipe line | — | Fleur: It flatters the line. | **ADOPT** | Tail to Fleur. |
| AZR-I01-WB-077 | 4 | changed | [1] Maya: Move the sign off the staff door. | Maya: It blocks the door. | **ADOPT** | Released rewrite; same speaker and beat (sign off the staff door). |
| AZR-I01-WB-078 | 5 | changed | [4] Maya: The staff door is clear. | Maya: That is allowed. | **ADOPT** | Released replaces "The staff door is clear." with Maya's dry sign-off. |
| AZR-I01-WB-079 | 5 | lettered, no recipe line | — | Staffer: You make joy sound permitted by form. | **ADOPT** | Tail to the staffer. |

### AZR_S1E01_P14

| ID | Panel | Kind | Recipe (idx) speaker: text | Released speaker: text | Class | Reason |
|---|---|---|---|---|---|---|
| AZR-I01-WB-080 | 1 | lettered, no recipe line | — | Sponsor Rep: Excellent. | **ADOPT** | Tail to the sponsor; matches panelPlan 1 ("sponsor approves"). |
| AZR-I01-WB-081 | 1 | changed | [1] Pip: You made crowd control sound like luxury skincare. | Pip: That sentence was grown in a lab. | **ADOPT** | Released rewrite; same speaker and beat (Pip mocks the polish). |
| AZR-I01-WB-082 | 2 | changed | [2] Beatrice: Sponsors understand it. | Beatrice: And cleared for public use. | **ADOPT** | Released wording matches panelPlan 2 ("cleared for public use"). |
| AZR-I01-WB-083 | 3 | lettered, no recipe line | — | Maya: Thanks. | **ADOPT** | Lettered; tail unambiguous. |
| AZR-I01-WB-084 | 3 | lettered, no recipe line | — | Beatrice: You sound surprised. | **ADOPT** | Lettered; tail unambiguous. |
| AZR-I01-WB-085 | 4 | lettered, no recipe line | — | Maya: I am. | **ADOPT** | Lettered; tail unambiguous. |
| AZR-I01-WB-086 | 4 | lettered, no recipe line | — | Beatrice: Fair. | **ADOPT** | Lettered; tail unambiguous. |
| AZR-I01-WB-087 | 4 | lettered, no recipe line | — | Julian: We’re landing on: closeness isn’t always care. | **ADOPT** | Lettered; tail unambiguous. |
| AZR-I01-WB-088 | 5 | lettered, no recipe line | — | Maya: It is also almost true. | **ADOPT** | Lettered; tail unambiguous. |
| AZR-I01-WB-089 | 5 | lettered, no recipe line | — | Beatrice: That is strong. | **ADOPT** | Lettered; tail unambiguous. |
| AZR-I01-WB-090 | 5 | lettered, no recipe line | — | Julian: Almost true is where people listen. | **ADOPT** | Lettered; tail unambiguous. |
| AZR-I01-WB-091 | 5 | lettered, no recipe line | — | Maya: Regular true. We talked about this. | **ADOPT** | Lettered; tail unambiguous. |

### AZR_S1E01_P15

| ID | Panel | Kind | Recipe (idx) speaker: text | Released speaker: text | Class | Reason |
|---|---|---|---|---|---|---|
| AZR-I01-WB-092 | 3 | lettered, no recipe line | — | Maya: Don’t reward pronunciation. | **ADOPT** | Lettered staff-side aside (panelPlan 3); pays off the P03 pronunciation gag. |
| AZR-I01-WB-093 | 3 | lettered, no recipe line | — | Sal: He said it correctly. | **ADOPT** | Tail to Sal. |
| AZR-I01-WB-094 | 7 | lettered, no recipe line | — | Maya: That one can stay. | **ADOPT** | Tail to Maya. |
| AZR-I01-WB-095 | 7 | lettered, no recipe line | — | Sal: Put it on your tombstone. | **ADOPT** | Tail to Sal. |
| AZR-I01-WB-096 | 8 | lettered, no recipe line | — | Maya: Do not make my tombstone brand-safe. | **ADOPT** | Tail to Maya. |

### AZR_S1E01_P16

| ID | Panel | Kind | Recipe (idx) speaker: text | Released speaker: text | Class | Reason |
|---|---|---|---|---|---|---|
| AZR-I01-WB-097 | 3 | speaker/tail | [1] Sal: Quiet window is holding. | Maya? (tail points to Maya; Sal is in the panel): Quiet window is holding. | **ASK** | Text exact. Keep Sal (art lettering error) or reassign to Maya as drawn? |
| AZR-I01-WB-098 | 3 | lettered, no recipe line | — | Maya: Good. | **ADOPT** | Tail to Maya. |
| AZR-I01-WB-099 | 4 | changed | [2] Pip: Please stay behind the rope; the walkway needs to stay clear. | Pip: That line is there because we respect you and also because bodies continue forward when excited. | **ADOPT** | Released wording matches panelPlan 4 ("explains why bodies keep moving when excited"). |

### AZR_S1E01_P17

| ID | Panel | Kind | Recipe (idx) speaker: text | Released speaker: text | Class | Reason |
|---|---|---|---|---|---|---|
| AZR-I01-WB-100 | 5 | changed | [6] Julian: I’ll ask the parent before sharing anything. | Julian: Clip that. | **ADOPT** | Released replaces the single line with a run; parent-permission intent survives. |
| AZR-I01-WB-101 | 5 | lettered, no recipe line | — | Maya: Julian. | **ADOPT** | Tail to Maya. |
| AZR-I01-WB-102 | 6 | lettered, no recipe line | — | Julian: With parent permission. | **ADOPT** | Tail to Julian. |
| AZR-I01-WB-103 | 6 | lettered, no recipe line | — | Julian: And no weird caption. | **ADOPT** | Tail to Julian. |
| AZR-I01-WB-104 | 6 | lettered, no recipe line | — | Fleur: Define weird. | **ADOPT** | Tail to Fleur. |
| AZR-I01-WB-105 | 7 | lettered, no recipe line | — | Everyone: JULIAN. | **ADOPT** | Group shout; the whole cast points at Julian. @azr.Everyone is already in this page's cast. |

### AZR_S1E01_P18

| ID | Panel | Kind | Recipe (idx) speaker: text | Released speaker: text | Class | Reason |
|---|---|---|---|---|---|---|
| AZR-I01-WB-106 | — | recipe line missing from art | [0] Comments: Care, not contact. (COMMENT BUBBLE) | — (not lettered) | **FIX-ART** | Released P18 repeats the P15 live segment; the scripted aftermath page was never drawn. Recipe stays; page needs a rebuild and re-release. |
| AZR-I01-WB-107 | — | recipe line missing from art | [1] Comments: My kid loved this. (COMMENT BUBBLE) | — (not lettered) | **FIX-ART** | Released P18 repeats the P15 live segment; the scripted aftermath page was never drawn. Recipe stays; page needs a rebuild and re-release. |
| AZR-I01-WB-108 | — | recipe line missing from art | [2] Comments: Did not expect to cry at distance. (COMMENT BUBBLE) | — (not lettered) | **FIX-ART** | Released P18 repeats the P15 live segment; the scripted aftermath page was never drawn. Recipe stays; page needs a rebuild and re-release. |
| AZR-I01-WB-109 | — | recipe line missing from art | [3] Father: We thought there would be more... event. | — (not lettered) | **FIX-ART** | Released P18 repeats the P15 live segment; the scripted aftermath page was never drawn. Recipe stays; page needs a rebuild and re-release. |
| AZR-I01-WB-110 | — | recipe line missing from art | [4] Pip: There was. It just used its inside voice. | — (not lettered) | **FIX-ART** | Released P18 repeats the P15 live segment; the scripted aftermath page was never drawn. Recipe stays; page needs a rebuild and re-release. |
| AZR-I01-WB-111 | — | recipe line missing from art | [5] VIP Guest: This felt more meaningful than the usual access thing. | — (not lettered) | **FIX-ART** | Released P18 repeats the P15 live segment; the scripted aftermath page was never drawn. Recipe stays; page needs a rebuild and re-release. |
| AZR-I01-WB-112 | — | recipe line missing from art | [6] Beatrice: Guests respond better when we give the experience a clear takeaway. | — (not lettered) | **FIX-ART** | Released P18 repeats the P15 live segment; the scripted aftermath page was never drawn. Recipe stays; page needs a rebuild and re-release. |
| AZR-I01-WB-113 | — | recipe line missing from art | [7] Julian: This is doing very well. | — (not lettered) | **FIX-ART** | Released P18 repeats the P15 live segment; the scripted aftermath page was never drawn. Recipe stays; page needs a rebuild and re-release. |
| AZR-I01-WB-114 | — | recipe line missing from art | [8] Sal: The turtles did nothing. | — (not lettered) | **FIX-ART** | Released P18 repeats the P15 live segment; the scripted aftermath page was never drawn. Recipe stays; page needs a rebuild and re-release. |
| AZR-I01-WB-115 | — | recipe line missing from art | [9] Maya: Do not discover animals resting. | — (not lettered) | **FIX-ART** | Released P18 repeats the P15 live segment; the scripted aftermath page was never drawn. Recipe stays; page needs a rebuild and re-release. |
| AZR-I01-WB-116 | - | lettered, no recipe line | — | Kyler: Three, two— | **FIX-ART** | Duplicate of P15 lettering on the wrong page; do not write back. |
| AZR-I01-WB-117 | - | lettered, no recipe line | — | Julian: Welcome to Sea Turtle Thursdays at Azure Reach, where today we are learning that care sometimes means not getting closer. | **FIX-ART** | Duplicate of P15 lettering on the wrong page; do not write back. |
| AZR-I01-WB-118 | - | lettered, no recipe line | — | Maya: Don’t reward pronunciation. | **FIX-ART** | Duplicate of P15 lettering on the wrong page; do not write back. |
| AZR-I01-WB-119 | - | lettered, no recipe line | — | Sal: He said it correctly. | **FIX-ART** | Duplicate of P15 lettering on the wrong page; do not write back. |
| AZR-I01-WB-120 | - | lettered, no recipe line | — | Fleur: The most beautiful thing we can offer these animals today is space, rhythm, and respect. | **FIX-ART** | Duplicate of P15 lettering on the wrong page; do not write back. |
| AZR-I01-WB-121 | - | lettered, no recipe line | — | Julian: Behind every magical moment at Azure Reach is a team making sure magic does not get in the way of care. | **FIX-ART** | Duplicate of P15 lettering on the wrong page; do not write back. |
| AZR-I01-WB-122 | - | lettered, no recipe line | — | Maya: That one can stay. | **FIX-ART** | Duplicate of P15 lettering on the wrong page; do not write back. |
| AZR-I01-WB-123 | - | lettered, no recipe line | — | Sal: Put it on your tombstone. | **FIX-ART** | Duplicate of P15 lettering on the wrong page; do not write back. |
| AZR-I01-WB-124 | - | lettered, no recipe line | — | Maya: Do not make my tombstone brand-safe. | **FIX-ART** | Duplicate of P15 lettering on the wrong page; do not write back. |

### AZR_S1E01_P19

| ID | Panel | Kind | Recipe (idx) speaker: text | Released speaker: text | Class | Reason |
|---|---|---|---|---|---|---|
| AZR-I01-WB-125 | — | recipe line missing from art | [2] Sal: It's a cupcake, Pip. | — (not lettered) | **ADOPT** | Not lettered; replaced by the Maya/Sal exchange below. |
| AZR-I01-WB-126 | 2 | lettered, no recipe line | — | Maya: No hesitation. | **ADOPT** | Tail to Maya. |
| AZR-I01-WB-127 | 2 | lettered, no recipe line | — | Sal: Respect is not delay. | **ADOPT** | Tail to Sal (mid-bite). |
| AZR-I01-WB-128 | 3 | lettered, no recipe line | — | Maya: The name helped. | **ADOPT** | Tail to Maya. |
| AZR-I01-WB-129 | 3 | lettered, no recipe line | — | Fleur: Say “our name.” | **ADOPT** | Tail to Fleur. |
| AZR-I01-WB-130 | 3 | lettered, no recipe line | — | Maya: No. | **ADOPT** | Tail to Maya. |
| AZR-I01-WB-131 | 6 | changed | [9] Julian: Care, not contact. Keep the door clear. | unclear: tail drops toward Pip: Care, not contact. | **ASK** | Recipe gives the whole recital to Julian. In the art the recital is split and the tails do not clearly reach Julian. |
| AZR-I01-WB-132 | 6 | lettered, no recipe line | — | unclear: tail toward Maya: And? | **ASK** | Part of the split recital. |
| AZR-I01-WB-133 | 6 | lettered, no recipe line | — | unclear: tail between Maya and Julian: Do not block the door. | **ASK** | Part of the split recital; replaces "Keep the door clear." |
| AZR-I01-WB-134 | 6 | lettered, no recipe line | — | unclear: tail rises from below the table: Good enough. | **ASK** | Part of the split recital. |

### AZR_S1E01_P20

| ID | Panel | Kind | Recipe (idx) speaker: text | Released speaker: text | Class | Reason |
|---|---|---|---|---|---|---|
| AZR-I01-WB-135 | 2 | balloon style | [2] Maya: He’s good at stealing things I didn’t want. | Maya (whisper balloon): He’s good at stealing things I didn’t want. | **ADOPT** | Text exact; lettered as a dotted whisper balloon like "You okay?". |
| AZR-I01-WB-136 | 2 | balloon style | [3] Pip: That is a skill. | Pip (whisper balloon): That is a skill. | **ADOPT** | Text exact; lettered as a dotted whisper balloon. |
| AZR-I01-WB-137 | 3 | lettered, no recipe line | — | Julian: The shift clarifies the emotional contract: guests feel included because they understand the boundary. | **ADOPT** | Julian presents (panelPlan 3); tail to Julian. |
| AZR-I01-WB-138 | 4 | lettered, no recipe line | — | Beatrice: That is usable. | **ADOPT** | Beatrice considers the proposal (panelPlan 4). |
| AZR-I01-WB-139 | 5 | lettered, no recipe line | — | Fleur: One of us. (mouthed, no balloon) | **ADOPT** | Unballooned mouthed text beside Fleur (panelPlan 5 conspiratorial glance). |
| AZR-I01-WB-140 | 6 | lettered, no recipe line | — | Maya: Never. (mouthed, no balloon) | **ADOPT** | Already in panelPlan 6 ("Maya mouths Never"), but missing from dialogueInline. |

### AZR_S1E01_P21

| ID | Panel | Kind | Recipe (idx) speaker: text | Released speaker: text | Class | Reason |
|---|---|---|---|---|---|---|
| AZR-I01-WB-141 | 1 | lettered, no recipe line | — | Julian: Good saw or meeting saw? | **ADOPT** | Lettered (label leak aside); speaker clear. |
| AZR-I01-WB-142 | 1 | lettered, no recipe line | — | Beatrice: Expansion saw. | **ADOPT** | Lettered; speaker clear (Beatrice also drawn twice in this panel). |
| AZR-I01-WB-143 | 2 | changed | [1] Maya: What are they proposing? | Maya: Expansion of what? | **ADOPT** | Released rewrite; same speaker and beat. |
| AZR-I01-WB-144 | 2 | changed | [2] Beatrice: A recurring conservation-day program. | Beatrice: The recurring conservation-day model. | **ADOPT** | Released rewrite; sets up "That is how models begin." |
| AZR-I01-WB-145 | 2 | speaker/tail | [4] Maya: That is how models begin. | Beatrice (printed label and tail): That is how models begin. | **FIX-ART** | Misattributed in the released art: labelled and tailed to Beatrice; recipe gives it to Maya. Recipe stays. |
| AZR-I01-WB-146 | 3 | lettered, no recipe line | — | Pip: What did they name the next one? | **ADOPT** | Lettered; speaker clear. |
| AZR-I01-WB-147 | 3 | changed | [5] Beatrice: There’s a Saturday family activation on the table. | Beatrice: There is a proposed Saturday family activation. | **ADOPT** | Released rewrite; same speaker and beat. |
| AZR-I01-WB-148 | 3 | lettered, no recipe line | — | Maya: Beatrice. | **ADOPT** | Lettered; speaker clear. |
| AZR-I01-WB-149 | 3 | lettered, no recipe line | — | Beatrice: I am only the messenger. | **ADOPT** | Lettered; speaker clear. |
| AZR-I01-WB-150 | all | format | [] (all lines): (no labels in recipe) | every balloon: Speaker name printed inside every balloon (e.g. "BEATRICE / CORPORATE SAW THE RECAP.", "SAL / I’M RESIGNING SPIRITUALLY.") | **FIX-ART** | Corrupted lettering in the released art. Recipe text has no labels and stays that way; write-back uses the unlabelled text. |

### AZR_S1E01_P22

| ID | Panel | Kind | Recipe (idx) speaker: text | Released speaker: text | Class | Reason |
|---|---|---|---|---|---|---|
| AZR-I01-WB-151 | 4 | lettered, no recipe line | — | Julian: She absolutely could. | **ADOPT** | Tail to Julian. |
| AZR-I01-WB-152 | 4 | lettered, no recipe line | — | unclear: Julian or Kyler: One of us. | **ASK** | Three "One of us." balloons over Julian and Kyler; tails do not settle who says which. |
| AZR-I01-WB-153 | 4 | lettered, no recipe line | — | unclear: probably Kyler: One of us. | **ASK** | As above. |
| AZR-I01-WB-154 | 4 | lettered, no recipe line | — | unclear: probably Kyler: One of us. | **ASK** | As above. |

## 3. Recipe edits for ADOPT items (not applied)

All edits touch only the field `dialogueInline` of the named record. The overlay files are gzip+base64-encoded JSON arrays of page records. Decode, edit the record whose `id` matches, and re-encode with the repository's usual tooling. WR did not re-encode anything. The JSON companion (`azure-reach-i01.json`, key `proposals`) holds the complete **proposed `dialogueInline` array** for each record. It contains ADOPT edits only: ASK lines are left out and FIX-ART lines keep the recipe text, so the array can be dropped in whole once approved. An "insert ... at proposed position N" index counts from 0 within the proposed array, not the current one. If any ASK is resolved toward adoption, insert the line where §2 lists it. Handles follow the existing `@azr.<Name>` convention. Every handle used is already in that page's `charactersInline`, so no shelf change is needed. "Sponsor Rep" maps to `@azr.Sponsor`, as on P09.

### `data/shows/azure-reach-s1/encoded/pages_e01_p01_p06.json.gzb64`

- **AZR_S1E01_P02**, field `dialogueInline`: 12 to 13 lines.
  - AZR-I01-WB-002: insert {"speaker": "Sal", "handle": "@azr.Sal", "text": "Yes."} at proposed position 4
- **AZR_S1E01_P03**, field `dialogueInline`: 5 to 19 lines.
  - AZR-I01-WB-004: remove dialogueInline[0] (Julian: "The program is currently listed for Thursdays.")
  - AZR-I01-WB-005: remove dialogueInline[1] (Maya: "The care schedule gives us a quiet window on Tuesdays.")
  - AZR-I01-WB-006: remove dialogueInline[2] (Maya: "Then let’s call it Sea Turtle Tuesdays. The turtles and care plan stay the same.")
  - AZR-I01-WB-007: remove dialogueInline[3] (Fleur: "I’ll update the banner and guest schedule.")
  - AZR-I01-WB-008: remove dialogueInline[4] (Kyler: "Guests will remember Tuesdays.")
  - AZR-I01-WB-009: insert {"speaker": "Julian", "handle": "@azr.Julian", "text": "Today, Azure Reach invites you into something ancient, luminous, and—"} at proposed position 0
  - AZR-I01-WB-010: insert {"speaker": "Julian", "handle": "@azr.Julian", "text": "Sea thurtle thurs—"} at proposed position 1
  - AZR-I01-WB-011: insert {"speaker": "Julian", "handle": "@azr.Julian", "text": "Sea turtle thirs—"} at proposed position 2
  - AZR-I01-WB-012: insert {"speaker": "Fleur", "handle": "@azr.Fleur", "text": "Sea Turtle Thursdays."} at proposed position 3
  - AZR-I01-WB-013: insert {"speaker": "Julian", "handle": "@azr.Julian", "text": "I know the words."} at proposed position 4
  - AZR-I01-WB-014: insert {"speaker": "Fleur", "handle": "@azr.Fleur", "text": "The words are suing you."} at proposed position 5
  - AZR-I01-WB-015: insert {"speaker": "Julian", "handle": "@azr.Julian", "text": "Sea Turtle Thurthdays."} at proposed position 6
  - AZR-I01-WB-016: insert {"speaker": "Kyler", "handle": "@azr.Kyler", "text": "Honestly, the struggle makes it more authentic."} at proposed position 7
  - AZR-I01-WB-017: insert {"speaker": "Fleur", "handle": "@azr.Fleur", "text": "Never lead with that sentence."} at proposed position 8
  - AZR-I01-WB-018: insert {"speaker": "Maya", "handle": "@azr.Maya", "text": "Tuesdays."} at proposed position 9
  - AZR-I01-WB-019: insert {"speaker": "Maya", "handle": "@azr.Maya", "text": "Sea Turtle Tuesdays. Easier to say. Same turtle."} at proposed position 10
  - AZR-I01-WB-020: insert {"speaker": "Julian", "handle": "@azr.Julian", "text": "Oh."} at proposed position 11
  - AZR-I01-WB-021: insert {"speaker": "Fleur", "handle": "@azr.Fleur", "text": "That is much better."} at proposed position 12
  - AZR-I01-WB-022: insert {"speaker": "Kyler", "handle": "@azr.Kyler", "text": "Clean. Memorable. Moves."} at proposed position 13
  - AZR-I01-WB-023: insert {"speaker": "Julian", "handle": "@azr.Julian", "text": "See? She’s good at this."} at proposed position 14
  - AZR-I01-WB-024: insert {"speaker": "Fleur", "handle": "@azr.Fleur", "text": "One of us."} at proposed position 15
  - AZR-I01-WB-025: insert {"speaker": "Kyler", "handle": "@azr.Kyler", "text": "One of us."} at proposed position 16
  - AZR-I01-WB-026: insert {"speaker": "Maya", "handle": "@azr.Maya", "text": "No."} at proposed position 17
  - AZR-I01-WB-027: insert {"speaker": "Maya", "handle": "@azr.Maya", "text": "It is better."} at proposed position 18
- **AZR_S1E01_P04**, field `dialogueInline`: 13 to 12 lines.
  - AZR-I01-WB-028: dialogueInline[5].text: "We make the guest takeaway bigger without adding animal contact." -> "We amplify the meaning, not the animals."
  - AZR-I01-WB-029: dialogueInline[6].text: "Whatever that means, keep people off the care path." -> "That sentence is wearing a scarf indoors."
  - AZR-I01-WB-030: remove dialogueInline[7] (Kyler: "The hashtag is moving.")
- **AZR_S1E01_P05**, field `dialogueInline`: 10 to 11 lines.
  - AZR-I01-WB-032: remove dialogueInline[1] (Maya: "How early?")
  - AZR-I01-WB-033: dialogueInline[8].text: "I cannot put 'less public, less moment' in front of the sponsor." -> "That is not a sentence I can put on a sponsor placard."
  - AZR-I01-WB-035: insert {"speaker": "Beatrice", "handle": "@azr.Beatrice", "text": "Later."} at proposed position 9
  - AZR-I01-WB-036: insert {"speaker": "Maya", "handle": "@azr.Maya", "text": "Also no later."} at proposed position 10

### `data/shows/azure-reach-s1/encoded/pages_e01_p07_p12.json.gzb64`

- **AZR_S1E01_P07**, field `dialogueInline`: 16 to 18 lines.
  - AZR-I01-WB-037: insert {"speaker": "Sal", "handle": "@azr.Sal", "text": "Yes."} at proposed position 1
  - AZR-I01-WB-038: insert {"speaker": "Sal", "handle": "@azr.Sal", "text": "Yes."} at proposed position 3
- **AZR_S1E01_P08**, field `dialogueInline`: 11 to 14 lines.
  - AZR-I01-WB-039: dialogueInline[0].text: "Sea Turtle Thursdays invites guests to slow down." -> "Sea Turtle Thursdays is not just a program. It is a weekly invitation to slow down—"
  - AZR-I01-WB-044: dialogueInline[5]: delete field "subtext" (currently "off-panel")
  - AZR-I01-WB-045: insert {"speaker": "Maya", "handle": "@azr.Maya", "text": "Good."} at proposed position 9
  - AZR-I01-WB-046: insert {"speaker": "Fleur", "handle": "@azr.Fleur", "text": "See? One of us."} at proposed position 12
  - AZR-I01-WB-047: insert {"speaker": "Maya", "handle": "@azr.Maya", "text": "Stop saying that."} at proposed position 13
- **AZR_S1E01_P09**, field `dialogueInline`: 15 to 17 lines.
  - AZR-I01-WB-048: insert {"speaker": "Sponsor Rep", "handle": "@azr.Sponsor", "text": "Love that."} at proposed position 1
  - AZR-I01-WB-049: insert {"speaker": "Julian", "handle": "@azr.Julian", "text": "Yes.", "subtext": "off-panel"} at proposed position 13
- **AZR_S1E01_P10**, field `dialogueInline`: 13 to 15 lines.
  - AZR-I01-WB-050: insert {"speaker": "Beatrice", "handle": "@azr.Beatrice", "text": "Yes."} at proposed position 1
  - AZR-I01-WB-052: insert {"speaker": "Beatrice", "handle": "@azr.Beatrice", "text": "That’s lovely."} at proposed position 4
  - AZR-I01-WB-053: dialogueInline[6].text: "The team protects care through choreography." -> "Yes. Exactly. Choreography of care."
- **AZR_S1E01_P11**, field `dialogueInline`: 11 to 16 lines.
  - AZR-I01-WB-055: dialogueInline[0].text: "Turtles stay on schedule. Quiet window stays quiet. Guests see a feeding session, not a release." -> "Turtles stay on schedule. Quiet window stays quiet. Guests get a clearer version of what this is."
  - AZR-I01-WB-056: dialogueInline[1].text: "Give me something I can tell the guests: no touching, no release, no adoption, and this is still worth their parking fee." -> "I need one sentence that means no touching, no release, no adoption, and this is still worth their parking fee."
  - AZR-I01-WB-057: insert {"speaker": "Julian", "handle": "@azr.Julian", "text": "Strong."} at proposed position 6
  - AZR-I01-WB-059: dialogueInline[7].text: "Sal clears the path. Pip resets guests. Fleur fixes the space. Beatrice holds sponsors." -> "Sal clears the path. Pip resets guests. Fleur fixes the space. Beatrice holds sponsors. Julian says only true things."
  - AZR-I01-WB-060: dialogueInline[8].text: "A quiet feeding session still takes time and care." -> "I often say emotionally true things."
  - AZR-I01-WB-061: insert {"speaker": "Maya", "handle": "@azr.Maya", "text": "Today we’re using regular true."} at proposed position 10
  - AZR-I01-WB-062: remove dialogueInline[9] (Maya: "Put boundary signs at both entrances.")
  - AZR-I01-WB-063: remove dialogueInline[10] (Maya: "Keep guests on the public side; staff need the full care path.")
  - AZR-I01-WB-064: insert {"speaker": "Kyler", "handle": "@azr.Kyler", "text": "Can I capture boundary content?"} at proposed position 11
  - AZR-I01-WB-065: insert {"speaker": "Maya", "handle": "@azr.Maya", "text": "No."} at proposed position 12
  - AZR-I01-WB-066: insert {"speaker": "Fleur", "handle": "@azr.Fleur", "text": "Maybe."} at proposed position 13
  - AZR-I01-WB-067: insert {"speaker": "Julian", "handle": "@azr.Julian", "text": "Tiny maybe."} at proposed position 14
  - AZR-I01-WB-068: insert {"speaker": "Maya", "handle": "@azr.Maya", "text": "Everyone stop being a maybe."} at proposed position 15

### `data/shows/azure-reach-s1/encoded/pages_e01_p13_p18.json.gzb64`

- **AZR_S1E01_P13**, field `dialogueInline`: 5 to 13 lines.
  - AZR-I01-WB-069: insert {"speaker": "Staffer", "handle": "@azr.Staffer", "text": "“Quiet window begins” or “respectful viewing”?"} at proposed position 1
  - AZR-I01-WB-070: insert {"speaker": "Fleur", "handle": "@azr.Fleur", "text": "Respectful viewing. Quiet window sounds like a daycare ghost story."} at proposed position 2
  - AZR-I01-WB-071: insert {"speaker": "Maya", "handle": "@azr.Maya", "text": "This is good."} at proposed position 3
  - AZR-I01-WB-072: insert {"speaker": "Fleur", "handle": "@azr.Fleur", "text": "Try again with warmth."} at proposed position 4
  - AZR-I01-WB-073: insert {"speaker": "Maya", "handle": "@azr.Maya", "text": "No."} at proposed position 5
  - AZR-I01-WB-075: insert {"speaker": "Fleur", "handle": "@azr.Fleur", "text": "That moves."} at proposed position 6
  - AZR-I01-WB-076: insert {"speaker": "Fleur", "handle": "@azr.Fleur", "text": "It flatters the line."} at proposed position 7
  - AZR-I01-WB-077: dialogueInline[1].text: "Move the sign off the staff door." -> "It blocks the door."
  - AZR-I01-WB-078: dialogueInline[4].text: "The staff door is clear." -> "That is allowed."
  - AZR-I01-WB-079: insert {"speaker": "Staffer", "handle": "@azr.Staffer", "text": "You make joy sound permitted by form."} at proposed position 12
- **AZR_S1E01_P14**, field `dialogueInline`: 4 to 14 lines.
  - AZR-I01-WB-080: insert {"speaker": "Sponsor Rep", "handle": "@azr.Sponsor", "text": "Excellent."} at proposed position 1
  - AZR-I01-WB-081: dialogueInline[1].text: "You made crowd control sound like luxury skincare." -> "That sentence was grown in a lab."
  - AZR-I01-WB-082: dialogueInline[2].text: "Sponsors understand it." -> "And cleared for public use."
  - AZR-I01-WB-083: insert {"speaker": "Maya", "handle": "@azr.Maya", "text": "Thanks."} at proposed position 5
  - AZR-I01-WB-084: insert {"speaker": "Beatrice", "handle": "@azr.Beatrice", "text": "You sound surprised."} at proposed position 6
  - AZR-I01-WB-085: insert {"speaker": "Maya", "handle": "@azr.Maya", "text": "I am."} at proposed position 7
  - AZR-I01-WB-086: insert {"speaker": "Beatrice", "handle": "@azr.Beatrice", "text": "Fair."} at proposed position 8
  - AZR-I01-WB-087: insert {"speaker": "Julian", "handle": "@azr.Julian", "text": "We’re landing on: closeness isn’t always care."} at proposed position 9
  - AZR-I01-WB-088: insert {"speaker": "Maya", "handle": "@azr.Maya", "text": "It is also almost true."} at proposed position 10
  - AZR-I01-WB-089: insert {"speaker": "Beatrice", "handle": "@azr.Beatrice", "text": "That is strong."} at proposed position 11
  - AZR-I01-WB-090: insert {"speaker": "Julian", "handle": "@azr.Julian", "text": "Almost true is where people listen."} at proposed position 12
  - AZR-I01-WB-091: insert {"speaker": "Maya", "handle": "@azr.Maya", "text": "Regular true. We talked about this."} at proposed position 13
- **AZR_S1E01_P15**, field `dialogueInline`: 4 to 9 lines.
  - AZR-I01-WB-092: insert {"speaker": "Maya", "handle": "@azr.Maya", "text": "Don’t reward pronunciation."} at proposed position 2
  - AZR-I01-WB-093: insert {"speaker": "Sal", "handle": "@azr.Sal", "text": "He said it correctly."} at proposed position 3
  - AZR-I01-WB-094: insert {"speaker": "Maya", "handle": "@azr.Maya", "text": "That one can stay."} at proposed position 6
  - AZR-I01-WB-095: insert {"speaker": "Sal", "handle": "@azr.Sal", "text": "Put it on your tombstone."} at proposed position 7
  - AZR-I01-WB-096: insert {"speaker": "Maya", "handle": "@azr.Maya", "text": "Do not make my tombstone brand-safe."} at proposed position 8
- **AZR_S1E01_P16**, field `dialogueInline`: 9 to 10 lines.
  - AZR-I01-WB-098: insert {"speaker": "Maya", "handle": "@azr.Maya", "text": "Good."} at proposed position 2
  - AZR-I01-WB-099: dialogueInline[2].text: "Please stay behind the rope; the walkway needs to stay clear." -> "That line is there because we respect you and also because bodies continue forward when excited."
- **AZR_S1E01_P17**, field `dialogueInline`: 7 to 12 lines.
  - AZR-I01-WB-100: dialogueInline[6].text: "I’ll ask the parent before sharing anything." -> "Clip that."
  - AZR-I01-WB-101: insert {"speaker": "Maya", "handle": "@azr.Maya", "text": "Julian."} at proposed position 7
  - AZR-I01-WB-102: insert {"speaker": "Julian", "handle": "@azr.Julian", "text": "With parent permission."} at proposed position 8
  - AZR-I01-WB-103: insert {"speaker": "Julian", "handle": "@azr.Julian", "text": "And no weird caption."} at proposed position 9
  - AZR-I01-WB-104: insert {"speaker": "Fleur", "handle": "@azr.Fleur", "text": "Define weird."} at proposed position 10
  - AZR-I01-WB-105: insert {"speaker": "Everyone", "handle": "@azr.Everyone", "text": "JULIAN."} at proposed position 11

### `data/shows/azure-reach-s1/encoded/pages_e01_p19_p22.json.gzb64`

- **AZR_S1E01_P19**, field `dialogueInline`: 10 to 14 lines.
  - AZR-I01-WB-125: remove dialogueInline[2] (Sal: "It's a cupcake, Pip.")
  - AZR-I01-WB-126: insert {"speaker": "Maya", "handle": "@azr.Maya", "text": "No hesitation."} at proposed position 2
  - AZR-I01-WB-127: insert {"speaker": "Sal", "handle": "@azr.Sal", "text": "Respect is not delay."} at proposed position 3
  - AZR-I01-WB-128: insert {"speaker": "Maya", "handle": "@azr.Maya", "text": "The name helped."} at proposed position 5
  - AZR-I01-WB-129: insert {"speaker": "Fleur", "handle": "@azr.Fleur", "text": "Say “our name.”"} at proposed position 6
  - AZR-I01-WB-130: insert {"speaker": "Maya", "handle": "@azr.Maya", "text": "No."} at proposed position 7
- **AZR_S1E01_P20**, field `dialogueInline`: 4 to 8 lines.
  - AZR-I01-WB-135: dialogueInline[2]: add field "subtext": "whisper"
  - AZR-I01-WB-136: dialogueInline[3]: add field "subtext": "whisper"
  - AZR-I01-WB-137: insert {"speaker": "Julian", "handle": "@azr.Julian", "text": "The shift clarifies the emotional contract: guests feel included because they understand the boundary."} at proposed position 4
  - AZR-I01-WB-138: insert {"speaker": "Beatrice", "handle": "@azr.Beatrice", "text": "That is usable."} at proposed position 5
  - AZR-I01-WB-139: insert {"speaker": "Fleur", "handle": "@azr.Fleur", "text": "One of us.", "subtext": "mouthed, no balloon"} at proposed position 6
  - AZR-I01-WB-140: insert {"speaker": "Maya", "handle": "@azr.Maya", "text": "Never.", "subtext": "mouthed, no balloon"} at proposed position 7
- **AZR_S1E01_P21**, field `dialogueInline`: 9 to 14 lines.
  - AZR-I01-WB-141: insert {"speaker": "Julian", "handle": "@azr.Julian", "text": "Good saw or meeting saw?"} at proposed position 1
  - AZR-I01-WB-142: insert {"speaker": "Beatrice", "handle": "@azr.Beatrice", "text": "Expansion saw."} at proposed position 2
  - AZR-I01-WB-143: dialogueInline[1].text: "What are they proposing?" -> "Expansion of what?"
  - AZR-I01-WB-144: dialogueInline[2].text: "A recurring conservation-day program." -> "The recurring conservation-day model."
  - AZR-I01-WB-146: insert {"speaker": "Pip", "handle": "@azr.Pip", "text": "What did they name the next one?"} at proposed position 7
  - AZR-I01-WB-147: dialogueInline[5].text: "There’s a Saturday family activation on the table." -> "There is a proposed Saturday family activation."
  - AZR-I01-WB-148: insert {"speaker": "Maya", "handle": "@azr.Maya", "text": "Beatrice."} at proposed position 9
  - AZR-I01-WB-149: insert {"speaker": "Beatrice", "handle": "@azr.Beatrice", "text": "I am only the messenger."} at proposed position 10
- **AZR_S1E01_P22**, field `dialogueInline`: 10 to 11 lines.
  - AZR-I01-WB-151: insert {"speaker": "Julian", "handle": "@azr.Julian", "text": "She absolutely could."} at proposed position 5

Records with no edit: P01 (ASK only), P06, P12 (exact match), P18 (FIX-ART: recipe stays). P04 D8, P10 D9 and P21 D4 also stay as written (FIX-ART).

## 4. FIX-ART items

| ID | Unit | Defect in released art | Recipe action |
|---|---|---|---|
| AZR-I01-WB-031 | P04 | Text exact, but the balloon is joined by a connector to Kyler's balloon in a panel where Maya does not appear, so it reads as Kyler's line. Recipe speaker (Maya) stays. | None; recipe stays |
| AZR-I01-WB-054 | P10 | Typo in the released art ("REFAAMES"). Recipe "reframes" is correct and stays. | None; recipe stays |
| AZR-I01-WB-106 | P18 | Recipe line [0] Comments: "Care, not contact." is missing; the page repeats P15. | None; recipe stays |
| AZR-I01-WB-107 | P18 | Recipe line [1] Comments: "My kid loved this." is missing; the page repeats P15. | None; recipe stays |
| AZR-I01-WB-108 | P18 | Recipe line [2] Comments: "Did not expect to cry at distance." is missing; the page repeats P15. | None; recipe stays |
| AZR-I01-WB-109 | P18 | Recipe line [3] Father: "We thought there would be more... event." is missing; the page repeats P15. | None; recipe stays |
| AZR-I01-WB-110 | P18 | Recipe line [4] Pip: "There was. It just used its inside voice." is missing; the page repeats P15. | None; recipe stays |
| AZR-I01-WB-111 | P18 | Recipe line [5] VIP Guest: "This felt more meaningful than the usual access thing." is missing; the page repeats P15. | None; recipe stays |
| AZR-I01-WB-112 | P18 | Recipe line [6] Beatrice: "Guests respond better when we give the experience a clear takeaway." is missing; the page repeats P15. | None; recipe stays |
| AZR-I01-WB-113 | P18 | Recipe line [7] Julian: "This is doing very well." is missing; the page repeats P15. | None; recipe stays |
| AZR-I01-WB-114 | P18 | Recipe line [8] Sal: "The turtles did nothing." is missing; the page repeats P15. | None; recipe stays |
| AZR-I01-WB-115 | P18 | Recipe line [9] Maya: "Do not discover animals resting." is missing; the page repeats P15. | None; recipe stays |
| AZR-I01-WB-145 | P21 | Misattributed in the released art: labelled and tailed to Beatrice; recipe gives it to Maya. Recipe stays. | None; recipe stays |
| AZR-I01-WB-150 | P21 | Corrupted lettering in the released art. Recipe text has no labels and stays that way; write-back uses the unlabelled text. | None; recipe stays |
| AZR-I01-WB-116 to AZR-I01-WB-124 | P18 | 9 balloons duplicated from P15 (Kyler "Three, two—" through Maya "Do not make my tombstone brand-safe.") | None; do not write back |

Text in the art that is not dialogue, outside the row counts, for the image system to note alongside any re-release:

- P09 panel 6: Maya's badge is garbled (reads approximately "MULAN / LIFE SUPPORT SIGNEEER"). P22: her badge is soft and garbled.
- P10: the sponsor carpet reads "GZURE REACH".
- P11 panel 1: unscripted header "AZURE REACH / ISSUE 1 • PAGE 11" is lettered into the art.
- P01: the banner reads "PRESENTED BY PELAGIC PURE WATER." with a trailing period (accepted variance per QA).
- Figure defects that affect who appears to speak: Maya is drawn twice in P04 panel 5 (probable), P08 panel 5 (where Fleur is absent) and P14 panel 5. Fleur is drawn twice in P10 panel 2. Beatrice is drawn twice in P21 panels 1-3. In P12, a Beatrice-like figure stands in the public queue.
- Two P13 tails lean toward Maya on lines the recipe gives to Fleur, but no change is needed because the text is exact and context makes the speaker clear. "You and doors have a narrow relationship." is addressed to Maya. In "No, not hidden. Intentional...", Fleur is directing the space.
- P07: "They think we hate fun." is lettered in panel 4 instead of panel 5. Dialogue order is unchanged, so no edit is needed.

## 5. Questions for the publisher (ASK)

**Q1. P01 caption label.** The released P01 caption reads `MAYA: "OUT FRONT, AZURE REACH LOOKS EFFORTLESS."`, with a printed speaker label and quotation marks. The recipe attributes the caption by subtext only (`CAPTION / MAYA`), and the other Maya captions in the issue (P02, P16, P22) have no label. Accept this as released styling with no recipe change (WR recommends this, and QA graded it acceptable variance), or log it as an art fix for a later re-release?

**Q2. P02 habitat-cam lines.** The texts "The turtles are fine." / "Turtles have boundaries." / "Humans remain the weak link." match exactly, but they are lettered over the habitat-cam panel (5), with tails toward unnamed operators, before the "Plush drop?" exchange (panel 6). The recipe order puts the plush exchange first. Options: (a) leave the recipe unchanged, since the texts match and the speakers are heard over the cutaway (WR recommends this); (b) reorder dialogueInline so D8-D10 come before D6-D7, and have WR draft matching panelPlan 4-6 wording for approval.

**Q3. Ambiguous speakers (tails).** For these lettered lines the tail does not settle who speaks. WR's proposed reading is given for each. Approve it or correct it; once settled, each line is compiled like an ADOPT item.

| ID | Unit / panel | Line | Tail shows | WR proposed reading |
|---|---|---|---|---|
| AZR-I01-WB-034 | P05 / 5 | No. | unclear: tail points to Fleur; Maya is not in the panel | Maya, off-panel (panelPlan 6: "Maya kills it") |
| AZR-I01-WB-040 | P08 / 2 | Still hate it. | unclear: tail drops toward Julian/Fleur | Maya (on the event name) |
| AZR-I01-WB-041 | P08 / 2 | Commit to the consonants. | unclear: tail drops toward Fleur/Kyler | Fleur (delivery coaching, echoes P03) |
| AZR-I01-WB-042 | P08 / 3 | It blocks the door. | unclear: tail drops toward Julian/Fleur; logically Maya | Maya |
| AZR-I01-WB-043 | P08 / 3 | Both statements are visually true. | unclear: tail drops toward Fleur/Kyler | Kyler |
| AZR-I01-WB-051 | P10 / 2 | But it’s actually a choreography of care. | Fleur? (tail points to Fleur; Julian is not in panel 2) | Keep Julian; log the tail as an art error |
| AZR-I01-WB-058 | P11 / 2 | Good. Severe, but good. | unclear: tail points to Fleur | Pip (the request was hers) |
| AZR-I01-WB-074 | P13 / 3 | Then I accept the cold version. | unclear: tail points to Maya; logically Fleur | Fleur |
| AZR-I01-WB-097 | P16 / 3 | Quiet window is holding. | Maya? (tail points to Maya; Sal is in the panel) | Keep Sal; log the tail as an art error |
| AZR-I01-WB-131 | P19 / 6 | Care, not contact. | unclear: tail drops toward Pip | Pip / "And?" Maya / "Do not block the door." Julian / "Good enough." Maya |
| AZR-I01-WB-132 | P19 / 6 | And? | unclear: tail toward Maya | (see the row above) |
| AZR-I01-WB-133 | P19 / 6 | Do not block the door. | unclear: tail between Maya and Julian | (see the row above) |
| AZR-I01-WB-134 | P19 / 6 | Good enough. | unclear: tail rises from below the table | (see the row above) |
| AZR-I01-WB-152 | P22 / 4 | One of us. | unclear: Julian or Kyler | Julian, then Kyler, then Kyler |
| AZR-I01-WB-153 | P22 / 4 | One of us. | unclear: probably Kyler | Julian, then Kyler, then Kyler |
| AZR-I01-WB-154 | P22 / 4 | One of us. | unclear: probably Kyler | Julian, then Kyler, then Kyler |

**Q4. Recipe prose that no longer matches adopted lettering.** Adopting the released lettering leaves some recipe prose describing the old beats. P03: the summary and panelPlan describe a care-schedule reason for Tuesdays, while canon has Julian failing to pronounce "Thursdays". panelCount is 10, but panelPlan has 5 entries and the released page has 16 panels. P11 panelPlan 5: Maya limits the camera to the public side. P13 panelPlan 5: Maya checks the staff doorway. P17 panelPlan 5: Julian says he will ask permission. P19 panelPlan 6: Maya recites. These are not lettering and are outside this proposal. Should WR draft matching summary/panelPlan text for your approval as a follow-up?

**Q5. P18 authority.** Released P18 duplicates the P15 live segment, so the scripted aftermath page was never published. WR classed this FIX-ART: the recipe stays as written and is the source for the rebuild. Please confirm. The alternative is to treat the duplicate as canon, which would mean replacing the P18 recipe with P15's lines. WR does not recommend that.

**Q6. Typography.** The released P03 interruptions are lettered with a double hyphen ("THURS--"). The proposal writes them as em dashes ("Thurs—") to match recipe convention (P15 "Three, two—"). Proposed apostrophes are curly (’) to match most existing lines. Approve, or should the art glyphs be copied literally?

**Q7. P05 balloon order.** In P05 panel 6, "Also no later." (Maya, left) and "Later." (Beatrice, right) sit side by side. The proposal orders them "No." / "Later." / "Also no later.", following panelPlan 6. Confirm this order.

## 6. Limits

- Lettering was read by eye, with no OCR. Texts were checked at 2x wherever a word was in doubt, but small punctuation differences such as a comma inside a long balloon could still be missed. Before compilation, the publisher or PROD may want to spot-check the longest ADOPT lines against the page.
- Speaker attribution uses tails, figure placement and sense. Every case where these disagree is listed under Q3 or FIX-ART instead of being decided by WR.
- No ledger entries were made, per the assignment's instruction (no ledger edits).
