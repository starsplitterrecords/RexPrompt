# Backyard Rockets Issues 1–2 editorial pages: align with released canon (WR proposal)

- **Status:** proposal for publisher approval, line by line. Nothing in this file is compiled. The PR that carries it changes no recipe.
- **Decision being carried out:** publisher, 2026-12-07, merged RexPrompt #614 and approved its Q3 (a): WR drafts a separate proposal that brings the unreleased Issue 1–2 editorial pages into line with released canon. Those captions are exact authored text, so each change needs its own approval.
- **Released canon used:** the released pages as written back into `BR_S1E01_R2_P01`–`P20` (#610) and `BR_S1E02_R2_P01`–`P24` (#611); records in `operations/writeback/2026-12-07/backyard-rockets-i01.md` and `-i02.md`. The approved drafts under `production/drafts/backyard-rockets/` are the released pages.
- **Units read in full:** `BR_S1E01_EDITOR_OPEN`, `BR_S1E01_EDITOR_CLOSE`, `BR_S1E02_EDITOR_OPEN`, `BR_S1E02_EDITOR_CLOSE` (every caption, plus title, summary, settingText, panelPlan and directionInline), and the `BR_S1E01_COVER` and `BR_S1E02_COVER` recipes in `covers.json`.
- **Rule followed:** only lines that state a fact released canon contradicts or does not contain are changed. Each replacement keeps the line's place, rhythm and job on the page, and the surrounding captions stay word for word.

## Proposed changes

| # | Unit | Current line | Conflict | Proposed replacement line |
|---|---|---|---|---|
| 1 | `BR_S1E01_EDITOR_CLOSE` caption 2 | Launch-Shop has one surviving relay. | "Surviving" says the Esperanza relay is still up, and "one" implies others were lost. Released I2 P10: "The homemade relay over Esperanza lasted eleven minutes." Released I1 P19: the satellite restored the purifier "for eleven minutes." No other relay exists in released I1. | The relay that bought it lasted eleven minutes. |
| 2 | `BR_S1E01_EDITOR_CLOSE` caption 3 | By sunrise, seven communities have asked for help. | The count of seven comes from the rebuild (R2 I2 P01, "Seven now."). Released canon never gives a count. Released I2 P01 opens on Tethergrid closing pumping windows, and the first counted requests come at the end of I2 ("Three new requests." / "Four.", P24). | By sunrise, more communities have asked for help. |
| 3 | `BR_S1E02_EDITOR_OPEN` caption 1 | One impossible night became seven requests before breakfast. | Same rebuild-only count of seven (R2 I2 P01). Released I2 P01 gives no count. | One impossible night became a pile of requests before breakfast. |
| 4 | `BR_S1E02_EDITOR_OPEN` caption 2 | The relay that saved Esperanza can reach one more town before its orbit becomes useless. | Says the relay is still in orbit with reach left. Released I2 P10: "The homemade relay over Esperanza lasted eleven minutes." The "one more town" setup comes from the rebuild (R2 I2 P01, "Two, if we lie to ourselves. One if we don't."). | The relay that saved Esperanza bought one town eleven minutes. |
| 5 | `BR_S1E01_EDITOR_CLOSE` summary (staging, not lettered) | Closing splash turns one successful water-access proof into a scale problem: requests are multiplying faster than one rocket and one relay can answer them. | Repeats the premise of item 1, a relay that can still answer requests. Only needed if item 1 is approved. | Closing splash turns one successful water-access proof into a scale problem: requests are multiplying faster than one rocket and an eleven-minute relay can answer them. |

### Notes on the replacements

- **Item 1** follows "Esperanza has three days of water." ("it" is the water). It sets up caption 6, "A rocket can win a few minutes.", which now pays off a stated number instead of an implied one.
- **Item 4** keeps captions 3 and 4 exactly: "One." now lands on "one town," and "That is not a network." echoes released I2 P01, "One satellite helps a settlement; I want a network they cannot switch off." The panelPlan's instruction to tighten the captions around ONE still holds.
- **Items 2 and 3** keep the requests premise, which the following captions depend on ("People start asking you to do it again."; "Launch-Shop can keep solving the same emergency one town at a time."). Released canon does not contradict requests arriving, only the count.
- **Item 5** is optional. Approve it with item 1 or leave it; the summary is not lettered.

## Checked, no change

- **`BR_S1E01_EDITOR_OPEN`:** all 28 captions agree with released I1. The Tetherwell history matches P04 ("One shared network gave the desert time to survive."). The authorization theme matches P01 (Tethergrid disabled a working purifier and well over missed payments). The crew, Launch-Shop and the homemade rocket all match. The direction's "nozzle failure or repair" is a do-not-show instruction and names nothing as canon.
- **`BR_S1E01_EDITOR_CLOSE`, captions 1 and 4–8:** "Esperanza has three days of water." matches I1 P19 ("long enough to make three days of drinking water"). "…one rocket, one satellite or one person." matches I2 P01. The panelPlan's "fading relay icon" fits a relay that lasted eleven minutes. Its do-not-show list ("legacy timing modules", "clock synchronization") names rebuild-only hardware but asserts nothing.
- **`BR_S1E02_EDITOR_OPEN`, captions 3–7, summary, panelPlan and direction:** consistent with released I2. The "one small fading orbital symbol" fits. "Timing-module salvage" appears only in the do-not-show list.
- **`BR_S1E02_EDITOR_CLOSE`:** all seven captions match released I2. "One relay went dark." / "The traffic went around it." match P23 ("Ridge node is gone." / "Traffic moved south before I touched anything."). "Competing priorities from the same town." matches P24 ("Same town, different priorities."). Summary, panelPlan and direction are consistent.
- **`BR_S1E01_COVER`, `BR_S1E02_COVER`:** the only text is DISPLAY trade dress (series, issue number, title). The staging describes a rocket under the Tethergrid tower's shadow (I1) and a copper relay against distant settlements (I2). Neither states a rebuild-only fact. Both recipes defer to the published Visions covers.

## How to approve

Reply with the item numbers to approve, for example "approve 1–4, reject 5", or give your own wording for any item. WR then compiles only the approved lines into `data/shows/backyard-rockets-s1/editorial_e01_close.json` and `editorial_e02_open.json` in a separate PR, assembles both units before and after, and confirms that nothing else changed.
