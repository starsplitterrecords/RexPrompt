# Rex Fleet punch-up (I4–I12): continuity plan

CAN, OPS-0058, 2026-11-30; revised (v2) the same day for the publisher's 2026-11-30 decisions. This is the plan WR writes from. Companion file: `scene-map.json`, which maps every RF unit to its FP scenes and RFFP pages and lists the FP scenes that have no RF page.

**Sources and authority, in order.** The publisher's hand-typed lines come first. Next is released canon: only **I1** is released on Visions. I2 exists only as the release candidate `release/rex-fleet-issue-02-candidate` (release date 2099-12-31), so it counts as approved art, not release. Then come the current assembled recipes (origin/main `b5586d41`) and finally FP (v7 manifest). I3 is out of scope until the publisher decides on its regeneration. Rex Fleet wins over FP on every fact unless the publisher says otherwise.

**American English everywhere** (publisher standing rule, 2026-11-30): spelling, idiom and rhythm, in dialogue, captions and directions.

---

## Decisions already made (apply them; do not ask again)

- **Abby and Tess are best friends, not sisters** (publisher, 2026-11-30). Earlier drafts made them sisters, but their locked images don't resemble each other. Every "sister"/"family" reference between them is a protected-fact correction. The affected units are listed in §B2.
- **Deka commands Thunderbreak from I4 to I12.** In I4–I6 Venn is removed by tribunal, is not aboard, and has no commission; offensive weapons release stays with the Admiralty (publisher commit `8f505c57`; the `issue_0{4,5,6}_thunderbreak_command_correction.json` overlays). **From I7, per the publisher (2026-11-30), FP governs: Deka commands the ship and Venn coordinates the Fleet task group.** Venn stays a main character, on a fall-then-rise arc that ends with her shaping the larger politics, not just ship tactics. The page plan is §V.
- **The I4 Tal Corvus mother is a new, non-recurring character**, not the I1 Luminara mother (publisher, 2026-11-30). The data change is in §B4.3.
- **I4 pilot calls** (publisher, 2026-11-30): keep P26's kettle beat; keep P05's "Your predecessor treated limits as invitations."; WR realigns the misplaced directions on P12, P15–P18 and P26 when compiling.
- **Calibration:** the RF_I04_P09 sample in `README.md` is the target for density. For voice, §A replaces "witty" as the house style.

---

## A. Character registers (v2)

**Witty contrast is one register, not the house style.** The publisher's taste shows more in Sunforge Outlaw I1, Vikings 2026 I1–I2 and Division Threshold I1 than in Rex Fleet. Each RF character below gets a *different* register from that range.

### A1. The range, from the publisher's own books

**Where the evidence comes from.**
- **Vikings I1** is released on Visions, and the publisher lettered it ("Lettering… J. Hines", end page). The text comes from the assembled `vikings-2026-s1-e01`.
- **Vikings I2, Division Threshold I1 and Sunforge I1** are approved drafts, assembled with `tools/assemble_recipes.cjs` at `b5586d41`.
- **Where art lettering beats the recipe.** These are the clearest signs of the publisher's hand:
  - Azure I1: the 113 ADOPT lines, approved 2026-11-29 and compiled in #425 (`operations/writeback/2026-11-28/azure-reach-i01.md`).
  - Sunforge I1: the approved-art lines in §5 of `operations/qa/2026-11-30-sunforge-outlaw-i01.md`. The write-back decision itself is still open (OPS-0055).

**The pattern.** The art version is almost always shorter and *implies*, where the later recipe text *explains*:

| Recipe (explains) | Approved art / released (implies) |
|---|---|
| Sunforge P14: "I'm staying with Tomas." | "No, sir." |
| Sunforge P07: "I wanted lunch." | "I meant I wanted lunch." … "That's not what you meant." / "It's what I mean now." |
| Azure WB-078: "The staff door is clear." | "That is allowed." |
| Azure WB-029: "Whatever that means, keep people off the care path." | "That sentence is wearing a scarf indoors." |

| Register | How it is done well | Lines |
|---|---|---|
| **Restraint** | Fear or grief goes into a caption or a silent panel. The mouth says something smaller. | Vikings I1 P05: caption "I cannot let my people see me tremble." / Bjorn: "Ah, that is a mighty vessel and a mighty port." DT P19: "The plate stays with me." … "I kept my arm." |
| **Plainness** | Short declaratives that carry a decision. No reasons given. | Sunforge P12: "He's still alive." / "Not for long." / "Then give me a hand." DT P04: "Blue arch. Keep moving." / "Bring him here." |
| **Warmth** | Care arrives as a practical arrangement, and somebody notices. | Vikings I2 P16: "Then tonight the key belongs to the room." / "That is unexpectedly sensible." DT P21: "Why?" / "Because you came down here in person." |
| **Deadpan** | A flat answer that refuses the other speaker's scale. | Vikings I1 P08: "I accept this parley under the rules of salt and iron." / "Uh-huh. Me too, bud." Azure: "That is allowed." Sunforge P08: "It hasn't accused me of anything." |
| **Menace** | Calm institutional words that close a door. No threat is spoken. | DT P06: "That's not an investigation." / "It's a deadline." DT P11: "Then what is it?" / "A jurisdiction." Sunforge P05: "Don't smile at me." |
| **Tenderness** | One plain question, or a goodbye that won't say it is one. | Vikings I1 P16: "There's no way back from here." / "There is always a way back." / "Not this time." Sunforge P17: "Tomas, are you all right with them?" / "Yeah. Go." Vikings I2 P22, Astrid: "For tomorrow. Sleep now." |
| **Procedural** | Lists and one-word checks. The rhythm itself is the joke or the tension. | DT P21: "Suppression. Ventilation. Security." / "Clean. Clean. Clean." Vikings I2 P15: "Removed. Bird released unharmed. Neighbor spoken to. No damage." Vikings I2 P03: "We're going to keep the list at fire." |
| **Witty contrast** | A proud speaker, a straight man, and the joke points at what is wrong. | Publisher RF I1 P03: "Oh? They're not asking this time?… kiss our flank" / "Captain Sol says she's staying in the lead, *-please-* protect us from the rear." |
| **Performed comedy** | Self-regard that the room deflates. | Azure: "I often say emotionally true things." / "Today we're using regular true." Azure: "Honestly, the struggle makes it more authentic." / "Never lead with that sentence." |

**Shared habits across all four books:**
- Most pages carry 4–8 short balloons.
- Questions are answered with one word.
- A silent panel often carries the turn.
- Captions do the inner voice or the dry narration, so dialogue doesn't have to.

### A2. Rex Fleet registers: one per character

The model lines below are targets for tone, not compiled text. Lines marked *RF* already exist in the recipes; *new* lines are CAN suggestions for WR to accept or replace.

| Character | Register | How they talk | Model lines |
|---|---|---|---|
| **Naomi** | Witty contrast (the cast's one quick tongue) | She needles Fleet and authority, proud and blunt. The joke lands on institutions and bad coffee, never on passengers in danger. | Publisher I1 P03, above. RF I12 P05: "One clock. Not one owner." |
| **Venn** | Restraint | She says less than she means and owns the cost without naming it. During the fall she asks rather than orders; in the rise she sets objectives, not helm orders. No quips, no doctrine. | *New* (I7 P04, from FP): "I haven't come back for the chair." RF I12 P20: "Yes. I'm sorry." |
| **Deka** | Procedural deadpan | Short orders to a crew she knows, with dry asides about the old ship. Exact about the record and about what the ship can't do. | RF I4 P04: "Someone told me we repaired it." *New* (I10 P20): "Helm, bring us around. Shields to the skiff." |
| **Halev** | Warmth | Care through arrangements: heat, doors, rooms. He takes the cost on himself and asks short questions. | Calibration: "How sure are you?" / "I'll call you myself." Released I1 P08: "Open the civic warming room. I'll take the council complaints in the morning." |
| **Jex** | Deadpan (transactional) | Prices everything and flattens the room's scale. On Tali he goes silent: a glance, or a slate moved out of reach. | Calibration: "It's a loan. You'll get it back when you stop charging people to sit down." *New* (I9 P14): "Separate slate." |
| **Abby** | Plainness | Short declaratives that carry the decision. She asks other captains and never commands them. | RF I6 P12: "They may. I'll put my name first." Released I1 P12: "I didn't say I could sell it." |
| **Tess** | Tenderness (through action) | Clipped and mechanical aloud. Care shows in seats, buckles and arrows, and in one plain question. | RF I6 P16: "Keep right. Leave room for the ones behind you." RF I12 P12: "No. You're late." |
| **Billie** | Menace (restrained) | Few words, cold, defiant; anger about scarcity and Fleet. Follow released canon, not `characters.json` "loud, brash". | Released I1 P09: "I decide where my cutters fly." RF I10 P10: "I do. Not cooked." |
| **Pike** | Performed comedy, dropped | A performer while it is safe (cake, cameras). When he chooses to rescue he goes plain, and after Shatterforge there is no comedy at all (I10 P22). | RF I4 P12: "I tested the cake. That's command responsibility." RF I4 P18: "For once, I'm not asking how we look." |
| **Dominion** | Institutional menace | Polite, formal certainty. He sets conditions rather than threats; the menace is in what the rules allow. Not a sneering villain. | RF I4 P05: "Your predecessor treated limits as invitations." *New* (I11 P19): "Because my captains were watching." |
| **Selene** | Procedural (the record) | Timestamps, order, sources, delivered as lists. | *New* (I11 P19, trimmed): "Sol's escorts. Then Thunderbreak. Then Saville's captains." RF I12 P16: "Keep the disagreements. Lock the telemetry." |
| **Sera** | Plainness that names who pays | Says who pays, then gives the instruction. | RF I9 P10: "I'll explain breakfast to them. Bring the wounded." |
| **Jia** | Procedural (measurement) | One-word findings. She won't guess. | RF I7 P04: "The delay is in what we're seeing." |
| **Triarch masks / Emissary** | Clinical menace | Decree-like. Fear is clinical, Trade transactional, Raid imperative. The Emissary is the one who voices the cost. | RF I4 P29 Fear: "They'll see what happened. They won't see how it ended." |
| **Civilians and children** | Warmth and household comedy | This is where the jokes live (kettle, jam, cake crumbs). Children are curious, not precocious. | RF I4 P01–P02 kettle and jam. Vikings I2 is the model: "It worked." / "The pigeon would have smoked less." |

**Rules:**
- **No quips while someone is in mortal danger**: tugs adrift, a knife, the vent plume, Skiff Four pinned.
- **At most one witty speaker per scene.**
- Captains under fire speak in orders.

### A3. What bad looks like (cut in this order)

1. **Lines that explain instead of imply.** This is the worst problem. If the art, the previous line or a silent panel already says it, the line goes. Three RF examples:

   | Unit | Current (explains) | Implied |
   |---|---|---|
   | I9 P14 | Jex: "Separate slate. She trusted me to keep people hidden, not use their addresses to save my business." | Jex: "Separate slate." He slides it inside his coat. |
   | I11 P19 | Dominion: "Because I have to send my captains out again under my orders. They watched us need a Verge pilot to lead." | Dominion: "Because my captains were watching." |
   | I12 P20 | Venn: "The tribunal made silence feel safer than another promise." / Naomi: "Safer for you." | Venn: "It was easier." / Naomi: "For you." / Venn: "Yes. I'm sorry." |

2. **Everyone witty.** FP gives every mouth the same dry, arch wit. Examples:
   - FP I8 Tess: "...So perhaps not all at once." This is also a wrong fact (sister).
   - FP I8 Deka: "I'm struggling to see how that could be misunderstood."
   - FP I4 Naomi: "If this is a speech about shared purposes, I can send you the one I made last month."
3. **Britishisms.** FP is full of them. Examples:
   - "I should hope so." (FP I7 Deka)
   - "the other way round" (FP I11 Venn)
   - "needs a mechanic rather badly" (V4-A)
   - "That improves my mood enormously." (V6-C)
   - "perhaps not all at once"

   Also no "colour", "grey", "realise", "favour", "whilst", "fortnight", "lovely" or "ghastly" as filler, and no "brilliant" as praise. Write American spelling and idiom.
4. **Quips in mortal danger, and more than one wit per scene** (A2 rules).
5. **Speeches and recaps.** Doctrine, plot summary or a restated tactical plan in dialogue. Captions that repeat what the art shows.
6. **Undrawable direction.** No "notices that", no abstract stakes in a panel plan.

---

## V. Venn arc, I4–I12 (publisher decision 2026-11-30)

**Shape.**
- **The fall** is the tribunal (I3) and her absence from I4 to I6.
- **The turn** is a bounded job she has to ask Deka's consent to take (I6/I7 seam).
- **The rise** has two stages. First she sets objectives that keep Fleet power from becoming coercion (I8–I11). Then she gains a seat at the Accord table and earns Naomi's answer (I12).

Venn never gives a helm, weapons or shield order to Thunderbreak's crew; those go to Deka. Venn talks to the task group, to other factions and to the record.

### V1. The fall (I4–I6): seeded without new pages

Venn has no RF page in I4–I6. Seed her fall in three existing pages:
- **I4 P05.** "Your predecessor treated limits as invitations." This is already decided; it names the fall in one line.
- **I4 P31** (silent montage, direction only). The "unresolved Fleet review" panel shows Venn alone in a review cabin, watching the same Tal Corvus footage, a pencil on a circled Auric repair estimate (image from V4-A). No dialogue. Her Keeper reference exists.
- **I6 P15** (+2 or 3 balloons; currently 4). After Deka refuses the Fleet credit, Dominion comes on the channel: he wants her ship as a coordination platform for Venn. Deka: "Send me her limits in writing." This is Deka's consent beat from V6-C and FP I7. It keeps the command decision Deka's.

### V2. The rise (I7–I12): who speaks on the bridge

The rule comes from FP I10 and I11: **Venn names the objective, and Deka turns it into ship orders.** Deka appears in the panels on every Thunderbreak page from I7 on, and she joins the I7–I12 cast pages (§B4.1).

**Dialogue changes (12 pages):**

| Page | Change |
|---|---|
| I6 P15 | The written-scope request, as above. |
| I7 P04 | **The turn.** Fold FP I7 Scene 2 and the essence of V6-C into it. Jia keeps her measurement. Deka asks the ship question ("Can it move a ship?"), replacing Venn's "A bad inversion?". Dominion confirms the appointment: "Lieutenant Deka remains in command. The tribunal finding stands." Venn: "I haven't come back for the chair." Deka: "Then let me tell the crew." Stay within 9 balloons. |
| I7 P11 | "Actual separation?" moves to Deka. Venn keeps "Naomi, can you split their timing?", a cross-faction request. |
| I8 P07 | "Weapons?" and "Inspect it." move to Deka. Venn keeps "Don't send it back into that blockade." |
| I10 P04 | "Keep our shields on their exit." moves to Deka. Venn keeps "Are the civilian skiffs loading?" |
| I10 P11 | Tess's shield request is answered by Deka: "You've got it." |
| I10 P20 | Venn: "Cover the skiff." Deka: "Helm, bring us around. Shields to the skiff." Cut "Abby knows what we're covering." (it explains) and give Abby a silent panel instead. |
| I11 P08 | "Prow shields." and "Not beyond her. Civilian skiffs downrange." move to Deka. |
| I11 P13 | Venn orders the whole task group off the volley clock. Deka: "Thunderbreak acknowledges. Break the firing clock." |
| I11 P17 | Venn: "Thunderbreak follows the Verge. Weapon reserve into the civilian shield." Deka names the cost and executes: "That puts our prow under his mast." / "Then keep the skiffs behind it." This replaces the Tactical/Venn exchange. |
| I11 P19 | **The rise to politics.** Venn joins Selene and Dominion and backs the ordered record over a Fleet-only one, with one line (e.g. "Name them in order. I'll sign it."). Fact kept: Selene refuses the Fleet-only record. |
| I12 P10 | Venn keeps the shared mark. Add Deka: "The lane's ours to cover." (from FP I12). |

**Unchanged dialogue, direction only (Deka in the chair, Venn at a coordination station): 10 pages.**
- I4 P31: the silent Venn panel (V1).
- I8 P03 and P11: Venn's lines stay. P11, "They haven't asked us", is her rise: she declines to fold the defectors under Fleet.
- I9 P04, P07 and P12: Venn's lines stay. The frigates and medics are task-group assets, and her accepting Sera's civilian boundary is political, not ship handling.
- I10 P23 and P27: Venn keeps Abby's lock record and the open search sector. This is the evidence custody that feeds I12.
- I11 P02: Venn keeps "Civilian count?" / "Keep them moving."
- I12 P20: the Naomi payoff stays Venn's. Apply the A3 trim.

**I12 P01–P08 need no command change.** Venn sits at the Relic Court as Fleet's negotiator, which is the top of the rise.

**Count:** 12 pages get dialogue changes and 10 get direction-only changes, so **22 RF pages are touched and none are added.** The CAST and editorial captions are listed in §B4.1.

### V3. What happens to FP's nine Venn scenes

- **V6-C** is folded, split between I6 P15 (Deka's written scope) and I7 P04 (appointment and chair). Kerr and Keating are dropped.
- **V4-A** is folded as an image only: the silent I4 P31 panel.
- **V5-C** is the low point of the fall (Dominion: "Don't confuse being disliked with being harmless"), and it cannot fold into any existing page. Venn has no I5 page, and putting her in Dominion's I4 P23 review would compromise Deka's independent inquiry.
  - **Default: drop it.** The lesson shows in her conduct instead: I8 P11 "They haven't asked us"; the I9 frigate refusals.
  - **If the publisher wants the fall shown on the page, that is the one unavoidable page growth: +1 page after I6 P15.** It would compress V5-C and V6-C into a single Dominion visit to the review annex: the accusation, then the offer, ending on "Ask Deka first."
- **V4-B, V4-C, V5-A, V5-B, V6-A and V6-B are dropped.** They rest on non-canon details: the retired surveyor, correspondence rules, the records-review process, and Kerr's and Keating's stage time. V6-B's consent point already lives in I8 P11.

---

## B. Protected facts

### B1. Thunderbreak command, I4–I12 (decided; see §V)

**Facts this decision changes (I7–I12):**
- Thunderbreak's commanding officer is Deka through I12. Before, the recipes had Venn with no explanation. The I4–I6 facts are unchanged.
- From I7, Venn holds a temporary Fleet task-group coordination appointment. Its limits:
  - Her rank is Commodore, and the tribunal finding stands.
  - She has no authority over Thunderbreak's crew, helm, weapons or engineering.
  - She has no authority over civilians, the Verge or the Shard captains.
- Deka accepted the coordination station on her ship only after getting its limits in writing (I6 P15 → I7 P04). This is a new fact, from FP.
- On Thunderbreak, ship orders are Deka's; task-group, cross-faction and record decisions are Venn's (§V2).
- From I12 P01, Venn is Fleet's negotiator at the Accord table. The recipes already show this; it is now the stated top of her rise.

**Unchanged:** I6's "no invented Venn reinstatement" (this is not reinstatement); "Thunderbreak followed" the Verge stand-down (I11 P19); "Yes. I'm sorry." (I12 P20).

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

### B4. Real conflicts between FP and Rex Fleet: resolve them in RF's favor

1. **Thunderbreak command from I7 to I12.** Decided: follow FP (§V). The facts that change are in §B1. COS should route these non-page items:
   - **I7–I12 CAST units.** Each lists "Commodore Ella Venn" under FLEET and omits Deka. Add "Lieutenant Erin Deka" to all six.
   - **I12 EDITOR_OPEN.** The recap reads "Ella Venn dropped her targeting. / Naomi followed." That is wrong twice: Deka now gives the order, and Naomi's escorts broke lock *first* (I11 P19). Suggested: "Naomi's escorts dropped their targeting. / Thunderbreak followed." The publisher approves the wording.
   - **I8, I9 and I11 ENDMATTER captions.** They describe Venn's objectives ("keeps Fleet power from turning Shard politics…", "keeps a lane open"). They stay true and need no change.
2. **Abby and Tess as "sisters" in FP.** FP has this in I8 (four places), I10 and I11. Cut it.
3. **The I4 Tal Corvus mother** (decided: a new, non-recurring character).
   - **What is wrong.** RF tags her `@starsplit.luminara.mother`. That handle is the released I1 Verge mother, who has a son, lives in Auric, and has a Keeper reference cropped from released I1. So the art would draw the wrong woman.
   - **Where she appears.** In seven I4 units:
     - Six carry the handle: **P01, P02, P03, P13, P26 and P30**. In each it sits in `charactersInline` and in her `dialogueInline` lines (17 places in `encoded/pages_i04.json.gzb64`), and the same six records are in the overlay `issue_04_character_dialogue_rewrite.json` (17 places).
     - **P31** names "the mother" and "the girl" in its prose only, with no handle.
     - Her daughter is already the generic `CHILD` everywhere.
     - Not affected: `RF_I01_COVER`, `RF_I01_CAST` and `RF_I02_CAST` (correctly the I1 mother), and I5 P16–P17 (the I1 boy, correctly).
   - **Option A, the minimal change (CAN recommends): no new handle.** Use the same convention as `CHILD`, `MECHANIC` and `NEIGHBOR`. In the six units:
     - Set the speaker handle to `MOTHER`.
     - Drop her from `charactersInline`.
     - Carry one fixed inline look on each of the seven pages: a woman from the Tal Corvus warrens, written once by WR and repeated verbatim.

     Nothing changes in `characters.json`. The risk is drift across seven pages, because there is no reference image.
   - **Option B: a new shelf handle**, e.g. `@starsplit.talcorvus.mother` with a `characters.json` entry marked non-recurring (I4 only). Choose this if the publisher wants a Keeper reference so her face holds across the seven pages.
   - **Either way:**
     - The handle name and look need the publisher's approval.
     - CAN normalizes the readable overlay and the encoded pages together, then scans for leftover `luminara.mother` in I4.
     - WR keeps writing her as "Mother".
4. **Venn scenes V4-A to V6-C (FP only).** See §V3: V6-C and V4-A are folded, and V5-C is dropped by default (or +1 page if the publisher wants it). The rest are dropped. Anything folded in I4–I6 stays off the bridge and has no causal effect on I4–I6 events.
5. **The I4 Deka inquiry.** FP Scene 10 runs 13 pages; RF P23 is a short evidence review. That is not a contradiction, but the inquiry's finding is never resolved anywhere in RF. Do not invent a verdict. Deka keeping command in I7–I12 is not a verdict either, so nothing should say she was cleared.

---

## C. Open threads: what each issue inherits and must hand on

| Issue | Inherits | Must hand on |
|---|---|---|
| I4 | Venn's tribunal removal (I3); Deka acting since I2; the Billie–Tess–Abby rupture (I3); Jex's I3 passage exposure; Jex's rib bandage; Tali missing | Gravefire's radiator damage; Billie without fuel; Deka's record and inquiry pending; Fear's cut footage; the grain shortfall; Tali unanswered |
| I5 | Fuel cut; radiator damage; shortfall | 28 crates owed; Ashfang cut off from the escort tracks; open-band timing; Fear hunting couriers |
| I6 | 28 owed; Trade's leverage | Tess's command forfeit; the seven exposed; the freighter's mast damage; the Tal Corvus seep; Fear's full recording; Venn's coordination appointment set up (I6 P15) |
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
| Deka | 9 | I4–I6 | 20 more in I7–I12 (§V2) |
| Shard caregiver | 9 | I9 | |
| Selene | 6 | | |
| Sera | 5 | | |
| Jia | 3 | | |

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
   - I8 P01: Raid recognizes the contest in P4, but Raid's line comes before Tess accepts.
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
