# Early acceptance check: approvals stored since 2026-11-30 20:00 UTC

- **Scope:** the 29 units with a "Store approved production draft" commit on `origin/main` since 2026-11-30 20:00 UTC (31 commits, all on 2026-12-01 between 13:37Z and 16:10Z). RF_I04_P03 and RF_I04_P04 were each stored twice (see "Store history" below). VIK_S1E03_P01 replaces an image approved on 2026-10-27.
  - Rex Fleet I4: P03–P10 (8)
  - Vikings 2026 I3: P01, P14–P18 (6)
  - Azure Reach I2: P17–P22, EDITOR_TEASER (7)
  - Sunforge Outlaw I2: P06–P10 (5)
  - Forces of Darkness, LLC: V01 S19, V01 S24, V02 S10 (3)
- **Purpose:** catch problems early, before issue-end QA. These are notes for the publisher, who makes every creative call. This is not an issue review and not mastering. Azure Reach I2 is now complete and has its own release-candidate report (`2026-12-01-azure-reach-i02.md`).
- **Evaluator:** QA (Claude Code). **Sources:** RexPrompt `4c50be93` (origin/main). Recipes were assembled with `node tools/assemble_recipes.cjs` (all 29 assembled, none failed). For Rex Fleet I4, the same assembler was also run on snapshots from before the punch-up compile (`fd41d366~1`) and before the 2026-12-01 write-back (`96783fcb~1`). Characters were compared with the Keeper references in `production/references/reference-keeper-manifest.json` and the visual anchors in each series' `characters.json`.
- **Standard:** `docs/standards/source/comic-production-continuity.md` (Post-Generation Audit, Defect Classification). Grades: **blocker** means wrong story, wrong speaker or wrong script; **minor** means a bounded local defect; **pass** means pass or acceptable variance.

## Checks performed

1. **Right page.** Each image was viewed whole at 600 px wide (the FOD strips at 1200 × 600). A reader test came first, then a comparison with the unit's own SETTING and PANEL PLAN. SHA-256 was compared against every image in `production/drafts/manifest.json`. There are no byte duplicates, and no unit shows a neighbor's scene.
2. **Lettering.** Every balloon and caption was read against the current assembled `[DIALOGUE]`, checking panel and speaker (tail direction). For RF I4 every line was also compared with the pre-punch-up recipe. Some items were confirmed at 1:1:
   - the SUN P09 panel 3 tails
   - the AZR teaser captions
   - the VIK P01 masthead
3. **Characters.**
   - Keeper sheets used:
     - Rex Fleet: Deka, Dominion, Naomi, Halev, Abby, Tessa, Billie, Jex
     - Vikings: Gunnar, Bjorn, Carrie, Astrid, Silas, the Kin
     - Azure Reach: all seven
     - Sunforge Outlaw: Eva, Brandon, Los Lagartos, Jessie
     - FOD: `characters_all`
   - The VIK P01 trade dress was compared with the approved I1 and I2 covers.
4. **Technical.** Each file was fully decoded with Pillow. I recorded size, mode, embedded profile, uniform edge rows and columns (padding check) and duplicate hashes.

**Limitations:**
- There are no Keeper references for Pike, Helm, Tactical, Sand Rider, Raina, Pilar, Mateo, Nico, Nia, Dora, Raf or Elliot. For them I checked only consistency with neighboring approved pages and the `characters.json` anchors.
- This was a quick check. I did not inspect every balloon at 1:1, and I reviewed adjacent-page transitions only where noted below.

## Results

| Unit | Grade | Why (one line) |
|---|---|---|
| RF_I04_P03 | pass | Correct Thunderbreak arrival over the evacuation line. 4/4 lines exact. This page's dialogue was not changed by the punch-up. |
| RF_I04_P04 | **blocker** | Right bridge scene, Deka on model. Panel 3 carries the pre-punch-up exchange: 2 old balloons in place of the 3 current lines. |
| RF_I04_P05 | **blocker** | Right Relic Court and feed scene, Dominion and Deka on model. 4 of 8 balloons are the pre-punch-up wording, including the "Your predecessor treated limits as invitations" line the publisher kept on 11-30. |
| RF_I04_P06 | minor | Right helmet-and-gantry scene. 8/9 current lines are present. It adds the cut line "Is that an apology?" and has the longer old "You can tell your own crew what to do." |
| RF_I04_P07 | **blocker** | Right stitch-and-slate scene, Tess and Abby on model. It is the full pre-punch-up script (11 balloons): the punch-up's "I trust you." / "That's worse. Now I have to be careful." beat is missing. |
| RF_I04_P08 | minor | Right freight-hall scene. 7/7 current lines exact, plus the cut Naomi line "A floor is a floor until somebody has to sleep on it." |
| RF_I04_P09 | **blocker** | Right Jex and Halev scene, but it is the full pre-punch-up script. 1 of 7 current lines is present ("I'll call you myself."). The Broker beat is missing. |
| RF_I04_P10 | pass | Correct Sunlash cockpit. 6/6 lines exact (dialogue unchanged by the punch-up). Naomi on model. |
| VIK_S1E03_P01 | minor | It is now the cover, as the recipe requires (the replaced 10-27 image was a story page). All 4 DISPLAY lines are exact and Gunnar is on model. The dawn sun rises behind Manhattan (west), and the trade dress drifts from I1/I2. |
| VIK_S1E03_P14 | pass | Correct rooftop-dusk page. 4/4 lines exact, correct speakers (Silas, Gunnar). Astrid and the Kin are silent. |
| VIK_S1E03_P15 | pass | Correct Carrie-finds-the-roof page. 4/4 lines exact, with Bjorn's two tails correct. Stack untouched, lid and water visible. |
| VIK_S1E03_P16 | pass | Correct page. 3/3 lines exact. Carrie and Bjorn two-shot, Astrid and the Kin silent, folder unopened. |
| VIK_S1E03_P17 | pass | Correct silent page. Fuel is left beside Bjorn, Gunnar checks the sky, Carrie sits with the folder. |
| VIK_S1E03_P18 | pass | Correct silent page: the stars break, Gunnar goes to the dark edge, and Silas watches from the access door. |
| AZR_S1E02_P17 | pass | Correct bracelet page. 8/8 lines exact, including both live comments. Pip and Julian on model. |
| AZR_S1E02_P18 | pass | Correct session-end page. 5/5 lines exact. Dora's cue and Julian's sign-off read. Fleur's ponytail is accepted. |
| AZR_S1E02_P19 | pass | Correct keepsake-station page. 5/5 lines exact. Nia (bob, light-blue polo), Beatrice and Elliot are distinct. |
| AZR_S1E02_P20 | pass | Correct food-court page. 6/6 lines exact. The menu reads DOLPHIN-SHAPED CHICKEN NUGGETS, unchanged. |
| AZR_S1E02_P21 | pass | Correct kelp-walk page. 4/4 lines exact. Maya's phone beat is present. |
| AZR_S1E02_P22 | pass | Correct sunset service-dock page. 4/4 lines exact. Maya and Sal on model. |
| AZR_S1E02_EDITOR_TEASER | pass | Correct Tidepool teaser. 9/9 captions exact (1:1). Nothing from the I3 conflict is spoiled. |
| SUN_S1E02_P06 | pass | Correct head-chair and token page. 7/7 lines exact. The token is returned beside the bowl. |
| SUN_S1E02_P07 | minor | 7/7 lines exact, correct speakers. The Sand Rider is drawn as an older man in a charro jacket and sombrero, with no goggles or face wrap. That matches neither his anchor nor the I2 cover. |
| SUN_S1E02_P08 | pass | Correct Raina-and-Pilar page. 8/8 lines exact. Optics and notebook present; panel 4 is over Eva's shoulder. |
| SUN_S1E02_P09 | **blocker** | 11/11 lines exact, but in panel 3 the tail of Raina's "You just arrived." points at Eva, so the wrong person says it. "Long enough to know he isn't Diaz." has no tail. |
| SUN_S1E02_P10 | pass | Correct Raina-questions-Brandon page. 10/10 lines exact, tails correct. The notebook stays shut. |
| FOD_V01_S19 | pass | Correct "The Ominous Hole". 6/6 lines exact. Eric and Hork on model. |
| FOD_V01_S24 | pass | Correct "A Different Kind of Victory". 5/5 lines exact. One orc-built fortress, the same building in panels 2 and 3. Raindew on model. |
| FOD_V02_S10 | pass | Correct "Weather Department". 4/4 lines exact. Frozen siege machines and troops, a performance report in panel 2. |

**Counts:** 20 pass, 4 minor, 5 blocker.

## Notes

### Blockers

- **RF_I04_P04, P05, P07 and P09: pre-punch-up script.** The I4 punch-up was compiled at `fd41d366` (2026-11-30 14:14Z). These pages were approved on 2026-12-01 (15:58–16:03Z), but each is lettered from the recipe as it stood before that compile. The art and staging match the current panel plans. Only the words are stale.
  - **P04, panel 3.** The art has:
    - Tactical: "Third-window screen orders received. Weapons release stays with Admiralty. Commodore Venn's removal stands."
    - Deka: "Understood. Send her the ship's status when we're clear."

    The current recipe has three lines:
    - Tactical: "Third-window screen orders, ma'am. Weapons release stays with Admiralty."
    - Deka: "And the Commodore?"
    - Tactical: "The finding stands. The ship stays yours."
  - **P05.** Four balloons are old (art first, then the current recipe):
    - Panel 2, Dominion: "Then I expect we understand each other." The recipe has "Then we understand each other."
    - Panel 2, Deka: "On the route, yes. I'm less certain about a ship that can't stay on it." The recipe has "On the route, yes. Disabled ships don't read orders, sir. They drift across them."
    - Panel 3, Dominion: "…every vessel still behind it." The recipe has "…every ship still behind it."
    - Panel 4, Dominion: "You hold a Fleet command, Lieutenant. Make sure…" The recipe has "Your predecessor treated limits as invitations, Lieutenant. Make sure…". The publisher explicitly kept this line in the punch-up decision of 2026-11-30.
  - **P07.** The art carries all 11 old balloons. These are absent from the current recipe:
    - "So is a knot in your hair. Doesn't mean it's a repair."
    - "Would it have changed your answer?"
    - "No. That's what makes it annoying."

    The current recipe's panel 3 payoff, Abby's "I trust you." and Tess's "That's worse. Now I have to be careful.", is missing. "You've made it worse.", "I couldn't move her. I need you there.", "You could've started with that." and Tess's last line are exact.
  - **P09.** The art carries all 8 old balloons. Examples: "Tell him I'll give the chair back when he stops charging for sitting." and "I used to sell information like this to a man who argued over the price of ink." The current recipe has these lines, and none of them is lettered:
    - the Broker's "That's my chair."
    - "Somebody wants your escorts in three places tonight."
    - "Sure enough to send it before I've written the invoice."
    - the "— any list —" version of the Tali line

    The old panel 3 exchange ("You're not asking for anything today." / "Today there's no time to haggle.") is drawn in a panel the current recipe leaves silent.
  - **Repair:** re-letter to the current recipe. This is lettering-only on P04, P05 and P09. On P07 the panel 3 beat is also lettering-only. The alternative is a publisher write-back, but that would reverse parts of the approved punch-up, as with the open RF_I04_P01 Mother lines.
- **SUN_S1E02_P09, panel 3.** Confirmed at 1:1. "You just arrived." has its tail aimed at Eva's hood, not at Raina at the left edge. "Long enough to know he isn't Diaz." has no tail. So Eva appears to say both lines, and panel 4 ("So did you.") loses its sense.
  - **Repair:** retarget the tail to Raina and add Eva's tail. This is a lettering-only fix.

### Write-back candidates (the art may have improved the wording; publisher's call)

- None among these 29 units. Every lettering difference found is superseded RF I4 recipe text (P04–P09), and the punch-up revised that text on purpose. It is not new wording from generation. Keeping any of it means writing old lines back over the approved punch-up. That is a publisher decision, like the still-open RF_I04_P01 Mother lines, but it is not an improvement candidate.
- **SUN_S1E02_P07:** if the publisher prefers the older scout as drawn, the Sand Rider anchor in `data/shows/sunforge-outlaw-s1/characters.json` would need to change. That would also contradict the approved I2 cover, so I do not recommend it.

### Minor notes

- **RF_I04_P06.** This is the same root cause as the blockers, but the bounded version: delete Abby's "Is that an apology?" (panel 2) and shorten Billie's panel 3 line to "Tell your own crew."
- **RF_I04_P08.** Delete Naomi's panel 2 "A floor is a floor until somebody has to sleep on it." The punch-up cut it. The other 7 lines are exact.
- **VIK_S1E03_P01 (cover).**
  - **Sun position.** The recipe says "Dawn light arrives from the correct eastern side of the city". The sun is on the horizon beside the Manhattan skyline, which is west of Bushwick, so it reads as a sunset.
  - **Trade dress.** Compared with the I1 and I2 covers:
    - The masthead is clean solid navy, without the distressed black texture.
    - The left badge is not fully boxed, and the star mark is smaller.
    - The strapline has one rule, not the I2 double rule.

    All four DISPLAY strings are exact. The top 23 px are the white masthead field, not padding.
- **SUN_S1E02_P07.** The Sand Rider anchor is "lean weathered ordinary human scout in layered canvas, wrapped face protection, sun goggles". The I2 cover follows it. P07 draws an older, moustached man in an embroidered charro jacket and sombrero, the same look as a Lagartos elder seen at the camp on P02 and P03. Readers may not recognise P07's speaker as the scout.

### Recipe-compilation observations (not art defects)

- **VIK_S1E03_P13 and P15.** After the 2026-12-01 write-back (`96783fcb`), Bjorn says "The merchant had no use for it." twice: to Silas on P13 (panel 5) and to Carrie on P15 (panel 3). Both pages letter it faithfully. If the repeat is not intended, the recipe should change one of them.
- **AZR_S1E02_P15–P17.** "Watch the far window." ends P15 and opens P16, and P17 ends on "Over by the far window." This was already noted on 11-30. See the Azure Reach I2 report.
- **RF_I04_P04.** The recipe calls the tactical officer "Tactical". The art draws a young man in Fleet uniform, which is acceptable variance.

### Store history (technical, no action)

- RF_I04_P03 was first stored (`f63eb65c`) with the image that is now P04. RF_I04_P04 was first stored (`344bac3c`) with the image that is now P05.
- Both were corrected within four minutes (`3510b364` P05, `8cd735b8` P04, `a5dec756` P03).
- The final state has three distinct files, each with its own scene.

### Technical

- All 29 files decode fully as PNG RGB. None has an embedded colour profile, and none is master size (2400 × 3840). This is acceptable for approved drafts under `masterPolicy`.
- Sizes:
  - 25 pages are 1024 × 1536 (2:3).
  - VIK_S1E03_P01 is 992 × 1586.
  - The three FOD strips are 1774 × 887, matching every other FOD strip.
- No padding bands. The widest uniform edge is 23 px, the white masthead field at the top of VIK P01. Otherwise the maximum is 12 px, which is panel-frame margin (SUN P09 10–12 px, RF P06 and P07 9 px bottom, AZR P17 and P18 6–7 px).
- No byte duplicates against any approved draft.

### Coverage

- Sunforge I2 now runs from the cover to P10 with no gaps.
- Rex Fleet I4 runs P01–P10. P01, P04, P05, P07 and P09 carry blocking pre-punch-up lettering, and P06 and P08 carry minor leftovers. Only P02 (minor, from 11-30), P03 and P10 are clean on script.
- Vikings I3 has P01–P18.

**Routing:**
- **Lettering correction:** RF_I04_P04, P05, P06, P07, P08, P09; SUN_S1E02_P09.
- **Image system:** SUN_S1E02_P07 (Sand Rider); VIK_S1E03_P01 (sun direction and trade dress, if the publisher wants it).
- **Publisher:** keep or re-letter the RF I4 pre-punch-up lines; the VIK P13/P15 repeat.
- **WR/CAN:** any write-back the publisher approves.
