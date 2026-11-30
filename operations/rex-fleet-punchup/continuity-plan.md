# Rex Fleet punch-up (I4–I12): continuity plan

CAN, OPS-0058, 2026-11-30. This is the plan WR writes from. Companion file: `scene-map.json`, which maps every RF unit to its FP scenes and RFFP pages and lists the FP scenes that have no RF page.

**Sources and authority, in order.** The publisher's hand-typed lines come first. Next is released canon: only **I1** is released on Visions. I2 exists only as the release candidate `release/rex-fleet-issue-02-candidate` (release date 2099-12-31), so it counts as approved art, not release. Then come the current assembled recipes (origin/main `b46ec120`) and finally FP (v7 manifest). I3 is out of scope until the publisher decides on its regeneration. Rex Fleet wins over FP on every fact unless the publisher says otherwise.

---

## Decisions already made (apply them; do not ask again)

- **Abby and Tess are best friends, not sisters** (publisher, 2026-11-30). Earlier drafts made them sisters, but their locked images don't resemble each other. Every "sister"/"family" reference between them is a protected-fact correction. The affected units are listed in §B2.
- **Deka commands Thunderbreak in I4–I6.** Venn is removed by tribunal, is not aboard, and has no commission. Offensive weapons release stays with the Admiralty. Source: publisher commit `8f505c57` and the `issue_0{4,5,6}_thunderbreak_command_correction.json` overlays.
- **Calibration:** the RF_I04_P09 sample in `README.md` is the target for voice and density.

## The one blocker (it affects I7–I12 only, not the I4 pilot)

**B1. Who commands Thunderbreak from I7 on?** The current RF recipes give Venn command from I7 to I12 with no explanation. Examples: I8 P03 "Hold the pickets", I10 P20 "Cover the skiff", I11 P17 "Thunderbreak, break offensive lock". Deka disappears after I6. Meanwhile I6's own direction forbids "invented Venn reinstatement". FP fills the gap differently:
- V6-C gives Venn a bounded, temporary task-group coordination job.
- Deka stays commanding officer and handles the ship. In FP I7, I8, I10, I11 and I12 Deka gives the helm orders and Venn sets the objectives.

The options for the publisher:
- **(a) Adopt FP.** Venn coordinates and Deka commands the ship. This makes ship orders in about 19 pages move to Deka. The pages are I7 P04 and P11; I8 P03, P07 and P11; I9 P04, P07 and P12; I10 P04, P11, P20, P23 and P27; I11 P02, P08, P13 and P17; I12 P10 and P20.
- **(b) Venn is reinstated.** A reinstatement beat would have to be written at the I6/I7 seam.
- **(c) Leave it as is.** The gap stays unexplained, which contradicts I6.

I4–I6 can go ahead now. WR should not finalize Thunderbreak bridge pages in I7–I12 until this is decided.

---

## A. Character registers (PROVISIONAL; the publisher calibrates them on the I4 pilot)

**Where the evidence comes from.** The publisher's own typed voice is I1 P03, commit `ac8ddfaa`, and it is lettered exactly in released I1 page 6. No other publisher commit edits Rex Fleet dialogue by hand. The other publisher-authored commits are bulk or generated rewrites, so they are not evidence of voice.

**How the publisher's joke works.** It comes from contrast: a proud captain is blunt, and a straight man softens it on the radio.
- Naomi: "Oh? They're not asking this time? Tell them we know this approach better than they do. so they can kiss our flank"
- Second, into comms: "Captain Sol says she's staying in the lead, *-please-* protect us from the rear."

Use that mechanism, and the calibration's running joke that points at what is wrong. Do not hand every speaker a quip.

**What not to copy from FP.** FP gives every mouth the same dry, arch British wit. Examples:
- FP I8 Tess: "...a sister who's furious with me and an arm that needs a week to heal. So perhaps not all at once." This is also now a wrong fact.
- FP I8 Deka: "I'm struggling to see how that could be misunderstood."
- FP I4 Naomi: "If this is a speech about shared purposes, I can send you the one I made last month."

Do not copy these registers wholesale. The rules:
- **No quips while someone is in mortal danger**: tugs adrift, a knife, the vent plume, Skiff Four pinned. Wit belongs to safety, aftermath and civilians passing the time. The I4 kettle/jam banter is right.
- **One wit per scene, at most.** Everyone else is plain.
- Captains under fire speak in orders.

| Character | How they talk | Evidence |
|---|---|---|
| **Naomi** | Proud, blunt, needles Fleet and authority. Humour leaks out under pressure, aimed at institutions or bad coffee, never at passengers in danger. No speeches, no deference. | Publisher: "Oh? They're not asking this time?… kiss our flank" (I1 P03). Released I1 P08: "Fleet protected the ship. It didn't insure the cargo." |
| **Venn** | Few words; orders as practical decisions; owns the cost; never claims credit. Apologies are plain. No quips, no doctrine speeches. | Released I1 P17: "Port-bow repairs come first. Auric gets the written conditions before the next convoy." I1 P06: "Then we stay. Keep the freighter covered." |
| **Deka** | Ship-wise and familiar with her crew. Dry about the old ship, exact about the record. Not arch with subordinates. | RF I4 P04: "Someone told me we repaired it." RF I4 P19: "Record it accurately. Then help me bring them back." |
| **Halev** | Cargo, heat, docks, people. Takes the cost on himself; mild self-deprecation; short questions. | Released I1 P08: "Count what's actually docked. No distribution promises until we know." / "Open the civic warming room. I'll take the council complaints in the morning." Calibration: "How sure are you?" / "I'll call you myself." |
| **Jex** | Transactional wit as armour; the joke points at the problem (chairs, invoices). Goes quiet about Tali, and silence or a glance carries it. Never sentimental aloud. | Calibration P09: "It's a loan. You'll get it back when you stop charging people to sit down." Released I1 P09: "Not much use if next week's grain stays in port." |
| **Abby** | Short, direct, practical. Tests ideas tentatively; hates wasted words. Asks other captains and decides for herself; never commands them. | Released I1 P12: "What if they could bring a share here without us intercepting them?" / "I didn't say I could sell it." RF I6 P12: "They may. I'll put my name first." |
| **Tess** | Dry, mechanical, deflating one-liners. Care shows through action (buckles, arrows, toolboxes), not declarations. Not a raconteur. | Released I1 P12: "Ashfang's collar survived your landing. Barely." / "Good. I've still got an actual collar to fix. Hand me that brace." RF I12 P12: "No. You're late." |
| **Billie** | Released canon has her sardonic, defiant and laconic: "I decide where my cutters fly." That differs from `characters.json` "loud, brash… theatrical". **Follow released canon.** Her anger is about scarcity and Fleet, and her lines are short. | Released I1 P09: "Then talk to the merchants. I decide where my cutters fly." Released I1 P12: "And thank Fleet for letting us eat? That's a hard bargain to sell." RF I10 P10: "I do. Not cooked." |
| **Pike** | A performer with vanity and cameras, comic when it is safe (the cake). Drops the act when he chooses to rescue. No comic exchange after Shatterforge, as the I10 P22 direction says. | RF I4 P12: "I tested the cake. That's command responsibility." RF I4 P18: "For once, I'm not asking how we look." |
| **Dominion** | Formal, institutional certainty; conditions rather than threats. Not a sneering villain. | Released I1 P17: "Agreed. Keep that route open if the measurements allow it." RF I4 P05: "Make sure you can defend whatever you decide." |
| **Selene** | Evidence first: timestamps and sources. Keeps disagreements on record. | RF I12 P16: "Keep the disagreements. Lock the telemetry." |
| **Sera** | Plainspoken; names who pays. | RF I9 P10: "I'll explain breakfast to them. Bring the wounded." |
| **Jia** | Measurement, not theory. | RF I7 P04: "The delay is in what we're seeing." |
| **Triarch masks / Emissary** | Sparse and decree-like. Fear is clinical, Trade transactional, Raid imperative. The Emissary is the one who voices the cost. | RF I4 P29 Fear: "They'll see what happened. They won't see how it ended." |
| **Civilians and children** | This is where the warmth and humour live. Children are curious and not precocious. | RF I4 P01–P02 kettle and jam. |

---

## B. Protected facts

### B1. Thunderbreak command: see the blocker above.

### B2. Abby and Tess are friends: the corrections WR must make

WR fixes these in the I4–I12 page text:
- **RF_I04_P07.** The summary and visual priority say "Abby and her sister Tess… as only family can". The panel plan says "The sisters argue". The direction says "Keep family damage from Issue 3". The dialogue is fine as it stands.
- **RF_I04_P24.** The summary has "the sisters' difficult relationships" and the direction has "the family dispute of Issue 3". Reframe both as friends and sisters-in-arms.
- **RF_I06_P06.** The direction says "in front of her sister".

These are not WR's page edits; report them to COS:
- **Series level (CAN normalization).** In `characters.json`, the `relationship` and `arc` fields for `abby.saville` and `tessa.banks` say they are sisters. That text is injected into:
  - I4: COVER, CAST, ENDMATTER
  - I5: CAST, ENDMATTER
  - I6: COVER, CAST, ENDMATTER
  - I7: CAST, ENDMATTER
  - I8: COVER, CAST, ENDMATTER
  - I10: COVER, CAST, ENDMATTER
  - I11: CAST, ENDMATTER
  - I12: COVER, CAST

  One source fix clears all of these. It is not WR page work, and this assignment does not allow data edits, so I am reporting it to COS.
- **Outside scope.**
  - I3 P11, P26 and P28. P26 has the lettered Billie line "She's your sister. I thought I was family too."
  - The I1 P10 and P12 directions. Released I1 lettering never says "sister".
  - FP I8, I10 and I11 "sister" lines and cues. Do not carry any of them over.

### B3. Facts each issue must keep (current recipes and released I1)

**Rules that apply to the whole series:**
- Shard captains are independent. Abby persuades and decides for herself; she cannot command Billie, Pike or the seven.
- Fleet never takes credit for Shard choices.
- No unscripted readable text.
- Jex supplied the I1 crossing time to Billie (released I1 P09). That is his original complicity, and his later transparency pays it back.

**I4.**
- Thunderbreak and Fleet:
  - Deka commands. Guns stay dark and weapons release stays with the Admiralty.
  - A junior Fleet escort leaves formation on its own initiative. Deka covers the gap and records it accurately. Venn orders nothing.
  - Dominion and Selene keep the whole record, and the officers are heard before any finding. The inquiry comes after the rescue.
- Escort positions: Gravefire holds the departure mouth and Sunlash the far exit.
- Jex sends Halev and Naomi a three-ship trace and does not charge for it. Halev opens the freight hall for shelter.
- Billie fires one burst into "clear space, no hulls". It scatters two tugs.
- Pike drops his camera feed, saves the first tug and cuts the grain pallet loose.
- Gravefire's port radiator buckles, and the damage lasts.
- Every skiff and both tugs survive.
- Billie refuses to burn the crop domes and loses the Triarch's fuel.
- Fear releases footage cut before the rescues.
- Auric is short of grain: Pike's pallet is lost and a convoy is missing.
- Tali's channel stays unanswered.

**I5.**
- Jex is pulled out of the shutter crush.
- The relief freighter carries 100 crates and is stuck outside a closed window.
- Jex publishes live timing on the open band, knowing raiders can read it. This is separate from the hidden passages he exposed in I3.
- Ashfang attacks the freighter:
  - Ashfang is out of fuel because of I4.
  - Billie breaks Abby's hold and the aft rack is lost, 28 crates.
  - Tess puts her damaged port side in the way, and Billie withdraws rather than fire through her.
- Abby cuts Ashfang off the shared escort tracks.
- Deka provides a defensive screen only. Gravefire keeps its "Shard hostile" designation.
- At Auric:
  - 72 crates arrive, and Sera keeps the 28 on record as owed.
  - Chalk arrows updated by workers beat the official markers.
- Fear orders the couriers identified.

**I6.**
- Trade holds Auric's grain to get Gate manifests and inspections.
- The windows and convoys:
  - There are two windows 30 minutes apart. Halev chooses food first and medicine second.
  - The medicine convoy also serves Shard clinics.
- Shard transponders go dark but the hulls don't move. Deka keeps Fleet identifiers on.
- Raid declares Tess's command forfeit, and she sails Gravefire anyway.
- The seven captains:
  - Abby keeps them in place and sends her order from the service comms bay: "I'll put my name first."
  - Each of the seven turns its guns away by its own choice.
- Billie crosses a loyalist's bow with her guns cold and stays independent.
- The food freighter's navigation mast is damaged.
- Deka refuses the Fleet credit.
- Tess finds an unexplained seep in Tal Corvus, and Fear keeps the whole recording.

**I7.**
- The corridor and the echoes:
  - The corridor measures stable, but returns arrive 1.7 seconds late.
  - The cause is physical and unknown. The Triarch did not cause it.
  - Synchronized burns correlate with the false returns.
  - Separation is recovered with a local workaround, and the echoes stay unexplained.
- Jex first leaves his windows live with the full survey attached (P03), then cancels and refunds them (P16).
- Billie stops firing at "pictures".
- Fear turns a real near miss into a demand for certification, then challenges who has the right to issue clearances.
- Three skiffs are still waiting at Tal Corvus.

**I8.**
- The challenge:
  - Pike's grievance is the repair plates Tess signed over to Auric's shelter wall.
  - Whoever yields loses the floor at Shardfall until reinstated. No ship changes hands.
  - Tess takes a **left-forearm** wound and forces a yield without killing Pike.
- Six of 18 pallets were bought off the manifest. That is the first clue, and the buyer is unknown.
- Naomi splits her unloading crew to open door Five.
- Two captains who are not among the seven refuse the muster. Raid freezes their berths and fuel. Fleet will not fold them under its authority, and Selene keeps their declarations separate.

**I9.**
- The assassin stabs Jex; Naomi interrupts the blow, and a payment chit is left behind.
- The unrest is paid provocation plus real anger, and a flare starts a fire.
- Jex gives up three things in turn:
  1. His bonded reserves, opened with no levy.
  2. The west freight door.
  3. The stock his workers cut through to fight the fire.
- Medical help:
  - Sera asks for medics and **no Fleet weapons**.
  - Venn refuses to use a frigate to clear the way.
  - Trade closes the east crossing.
- The evidence:
  - One account tree links the knife, the flare and the cargo diversions. The financier stays unknown.
  - Jex publishes the records, including his own, but keeps Tali's refuge routes separate.
  - An honest buyer is hurt by Jex opening the stores.
  - Fear seizes the seal plates, but the copies survive.

**I10.**
- Fear's emissary locks the Shatterforge vents to force families onto Triarch transport, and Abby sees it.
- Jex's relay purchase three days earlier is a lead, not proof.
- Pike and Billie:
  - Pike blocks the skiffs to get his broadcast.
  - Billie backs off ("not cooked"), then confirms the lock and refuses the order.
- Tess finds Arun.
- Scythe shields the crown vent.
- Thunderbreak covers the skiff, not Scythe.
- Broken Oath is scorched and its cameras are lost.
- Abby passes the authenticated lock record to Thunderbreak.
- Scythe vanishes with **no proof of death**. Abby is listed as "unaccounted for" and the search sector stays open.
- Two captains take Scythe's vector.
- Sera shelters families without sorting them by faction.
- Jex publishes Abby's record together with his own trail.
- Raid targets Auric Gate.

**I11.**
- Before the battle:
  - 23 civilians are in the approach, and the lane is not closed.
  - Billie attacks Fleet but refuses civilian targeting and will not relay "burn the Gate".
  - The Verge escorts stay with the traffic.
  - Thunderbreak declines a shot at Ashfang because of the skiffs downrange.
- Skiff Four:
  - Pike's debris damages its **aft steering jet**.
  - Tess calls Billie for help with it.
- Raid orders the Gate burned with civilians inside.
- Synchronized volleys cause the echoes (Jia), and the volley clock is broken.
- Scythe returns scarred, and Abby's captains choose for themselves to follow.
- The stand-down goes in order: the Verge first, then Thunderbreak, then Abby's bloc. Under the I11 battle revision, the battery stand-down applies only to Thunderbreak.
- Billie disables Pike's **weapon mast**.
- The result is an armed impasse, not a victory. Selene refuses a Fleet-only record.

**I12.**
- The ceasefire expires at 0600.
- Jex's ledgers do not claim the network caused every shortage.
- The Accord:
  - Billie's objection to "Fleet timing authority" produces shared, two-party timing and closure.
  - Billie leaves a coin and stays outside the Accord.
  - Terms: published windows, mixed escorts, weapons cold in the civilian perimeter, no first fire, cargo before military repositioning, two-party closure unless the Gate is failing, shared raw logs.
  - It is a **30-day trial at Auric Gate only**, not a union.
- Raid waits.
- Jex still charges for bookings.
- Tali's channel is still dead.
- Venn tells Naomi "Yes. I'm sorry." about her silence during the tribunal.

### B4. Real conflicts between FP and Rex Fleet: resolve them in RF's favour

1. **Thunderbreak command from I7 to I12** (B1). This one needs the publisher.
2. **Abby and Tess as "sisters" in FP.** FP has this in I8 (four places), I10 and I11. Cut it.
3. **The I4 evacuee mother.**
   - FP gives a Tal Corvus mother a daughter and a husband, and RF's dialogue and panel plan agree.
   - But RF tags her `@starsplit.luminara.mother`. That is the released I1 Verge mother, who has a **son** and has lived in Auric since I1. The art would draw the wrong woman.
   - CAN recommends a new unnamed Tal Corvus mother and daughter. This is an identity change: CAN will present it to the publisher with options and normalize only after approval.
   - WR should write the scenes as "Mother/Child" and leave the handle alone.
4. **Venn scenes V4-A to V6-C (FP only).** They add details that are not canon: a retired surveyor, correspondence rules, a records-review process, and stage time for Kerr and Keating. The FP addendum itself flags them as unverified. If any are folded in, keep them strictly off-bridge and with no causal effect on I4–I6 events. Suggested default: keep at most V6-C, compressed, and only if the publisher picks B1(a). Drop the rest.
5. **The I4 Deka inquiry.** FP Scene 10 runs 13 pages; RF P23 is a short evidence review. That is not a contradiction, but the inquiry's finding is never resolved anywhere in RF. Do not invent a verdict.

---

## C. Open threads: what each issue inherits and must hand on

| Issue | Inherits | Must hand on |
|---|---|---|
| I4 | Venn's tribunal removal (I3); Deka acting since I2; the Billie–Tess–Abby rupture (I3); Jex's I3 passage exposure; Jex's rib bandage; Tali missing | Gravefire's radiator damage; Billie without fuel; Deka's record and inquiry pending; Fear's cut footage; the grain shortfall; Tali unanswered |
| I5 | Fuel cut; radiator damage; shortfall | 28 crates owed; Ashfang cut off from the escort tracks; open-band timing; Fear hunting couriers |
| I6 | 28 owed; Trade's leverage | Tess's command forfeit; the seven exposed; the freighter's mast damage; the Tal Corvus seep; Fear's full recording; **Venn's status (B1)** |
| I7 | The seep; the seven's legitimacy | Echoes unexplained, with a synchronized-burn correlation; Fear challenging clearance rights; three skiffs at Tal Corvus |
| I8 | The clearance challenge | Tess's left-forearm wound; Pike's lost standing; two more defectors frozen; diverted pallets (clue 1) |
| I9 | Pallet clue; Tess bandaged | Jex's stab wound; one account tree, financier unknown; Tali's routes protected; seal plates seized |
| I10 | Account tree; Jex recovering | Abby unaccounted for; lock record with Thunderbreak; Broken Oath scorched; Raid targeting the Gate; two captains on the outer vector |
| I11 | Abby missing; Gate targeted | Skiff Four's damage; Pike's mast disabled; armed impasse; Selene's corroborated record; synchronized volleys identified as the echo cause |
| I12 | Impasse; ceasefire clock | Ends with a 30-day trial. Tali, the financier, the Deka finding and Billie outside the Accord all stay **open on purpose**. Do not resolve them. |

---

## D. Visual continuity

**Canon looks in the Keeper.** These come from `production/references/reference-keeper-manifest.json`, all cropped from released I1:
- Fleet: Venn, Dominion, Rhyne
- Verge: Naomi, Halev, Wallace, the Luminara mother and boy
- Shards: Abby, Tess, Billie, and the Raid, Trade and Fear masks
- Jex (acting and pose study)
- Settings: Thunderbreak bridge and Auric Bazaar

The Keeper is the authority on looks. One conflict: `characters.json` gives Tess "silver-gray curls", but the released art shows her with pale blonde curls. The Keeper wins.

**Recurring speakers with no reference.** Counts are I4–I12 pages.

| Character | Pages | Issues | Note |
|---|---|---|---|
| Pike | 14 | I4, I8, I10, I11 | |
| Emissary | 13 | every issue | |
| Deka | 9 | I4–I6 | about 19 more if B1(a) |
| Shard caregiver | 9 | I9 | |
| Selene | 6 | | |
| Sera | 5 | | |
| Jia | 3 | | |
| Kerr and Keating | | | only if V-scenes are folded in |

Each of these needs a Keeper reference before art.

**Damage states that carry forward:**
- **Gravefire's port radiator.** Buckled at I4 P21 and stated through I6. It goes **silent in I7–I11** and returns at I12 P18 ("still needs repairs"). Keep it visible throughout.
- **Tess's left-forearm bandage** from I8 P06 on.
- **Jex:** rib bandage in I4; stab wound from I9 through I10 ("still recovering").
- **The food freighter's navigation mast** (I6).
- **Broken Oath** is scorched and loses its cameras in I10. In I11 P03 Pike is "rebuilding the image", so show it as patched, not pristine. Its weapon mast is disabled at I11 P18.
- **Scythe** is scarred from I10 onward (I11 P14 onward).
- **Skiff Four's aft steering jet** (I11).
- **Thunderbreak's port-bow scrape** (I1 P04) was ordered repaired at released I1 P17 and was last referenced at I2 P12. I4 calls the ship "repaired". Do not reintroduce it.
- **Ashfang's torn collar** (I1) does not carry past I2.

---

## E. Recipe defects to fix in the same pass

1. **Authored "Panel N" subtext points at panels that don't exist** (16 pages):
   - I10: P04, P05, P06, P08, P10, P11, P13, P16, P18, P20
   - I11: P02, P03
   - I12: P04, P08, P11, P12

   Rewrite each page with its panel plan and dialogue placement aligned. Clean mode (`promptPanelMode: "clean"`) supersedes the 2026-11-30 mapping proposals.
2. **Subtext out of reading order or contradicting the action:** I9 P14, and I12 P01, where the subtext is keyed by speaker.
3. **Action contradicts dialogue** (from the mapping proposals):
   - I5 P10: the officer's anger is in P3, but the officer's line is in P2.
   - I6 P03: Jex is already sending the times before Halev orders it.
   - I8 P01: Raid recognises the contest in P4, but Raid's line comes before Tess accepts.
   - I10 P20: Venn speaks but appears in no panel.
   - I11 P16: Billie "silently calculates", yet she speaks twice.
   - I12 P07: the action gives the cargo-priority line to Halev, but Sera speaks it.
4. **Cast gaps:**
   - I11 P17: Naomi speaks but is not in the cast, so the generator gets no reference for her.
   - Generic speakers missing from `charactersInline`: I6 P12 Shard Captain, I10 P11 Civilian, I11 P04 Officer.
   - I12 P18: the speaker is "Kid" but the handle is `child`.
5. **Speaker labels.** I8 uses full titles ("Captain Naomi Sol", "Commodore Ella Venn"…) where every other issue uses short names. Normalize them.
6. **Identity:** the I4 mother handle (B4.3). **Relationship:** B2.

---

## F. Page budget and how much of I4 is already at target

- Each page gets **6–9 balloons, about 100 words or fewer, and one signature beat**. Prefer a silent panel to an explanatory line. Every direction must be drawable: no "notices that", and no abstract stakes in the panel plan.
- **I4 density is mostly at target**:
  - 23 of 31 pages are within 6–9 balloons.
  - Over: P06 (10), P07 (11), P11 (12 balloons, 152 words: trim Billie's anecdote to about half) and P12 (12).
  - Under by design: P03 (4) and P17 (5).
  - Silent on purpose: P28 and P31.
- **I4 voice is not at target.** The `issue_04_character_dialogue_rewrite.json` overlay already covers all 31 pages, but its lines explain. Compare the current P09 ("I used to sell information like this to a man who argued over the price of ink") with the calibration. So I4 needs a voice and subtext pass, not a rebuild. Replace P09 with the calibration.
- **I5–I12 are thin.**
  - Most pages carry 2–5 balloons, and 38 story pages have none (I10: 12; I11: 9; I7: 5; I12: 5; I5: 4).
  - Many silent action pages are correct. But talk pages at 2–4 balloons should grow toward 6–9 from FP material, curated rather than transcribed.
  - FP is itself thinner than RF from I10 to I11: 22 and 18 FP pages against 30 and 22 RF pages. Expect less to draw on there.
- **FP scenes with no RF page: 10, all in I4–I6.** They are listed in `scene-map.json`, and none should be added by default. Every RF page has an FP analogue. Twenty-two RF pages carry recurring characters who are absent from their mapped FP scene (`fpLacks`); WR writes those beats without FP material.
