# Rex Fleet Issue 7: punch-up proposal (OPS-0060, WR)

**Status: proposal for publisher approval (Option B). Nothing is compiled.** Base: origin/main `a0bc606f`. Machine-readable version: `rex-fleet-i07.json`.

1. **Pages.** Dialogue changes on 10 of 19 story pages. The other 9 are unchanged because they already work or are silent by design: P01, P07, P08, P12, P14, P15, P17, P18 and P19. All 19 pages move to clean panel mode, with drawable actions and every line assigned to a panel. Talk pages carry 4–9 balloons; P14 (1) and P19 (2) are short by design, and P01, P08, P12, P15 and P18 stay silent. Page count unchanged.
2. **Three best improvements.**
   - P04: Venn says "I haven't come back for the chair." Deka: "Then let me tell the crew."
   - P03: Jex says "I could sell a warning." Naomi: "Would that make them safer?" Jex: "No. I said I could sell one."
   - P05: the evacuee asks Tess "Are you scared of it?" and Tess answers "Yes. Get aboard."
3. **Venn arc and protected facts.**
   - From I7, Deka commands Thunderbreak and Venn coordinates the task group (plan §V2). Two pages change.
     - P04 is the turn. Deka asks "Can it move a ship?"; Dominion confirms the appointment ("Lieutenant Deka remains in command. The tribunal finding stands."); then Venn and Deka trade the chair lines above.
     - P11: "Actual separation?" moves to Deka; Venn keeps "Naomi, can you split their timing?"
   - Deka joins the cast of both pages; Dominion joins P04.
   - Venn gives no ship orders. The echoes stay unexplained, and three skiffs are still waiting at Tal Corvus.
   - Missing speaker handles are filled in: Evacuee, Pilot, Crew and Scribe. "judgement" becomes "judgment" in the P11 direction.
4. **You decide.** Nothing new on these pages. The `@starsplit.officer` question from I5 (b) also applies to Billie's officer on P06.
5. **Verified.** I applied the JSON to a scratch copy outside the repo and ran the real assembler. All 24 units assemble; every dialogue line on every story page starts with "Panel N —"; every proposed line appears verbatim; the units not listed here are byte-identical.

**Non-story protected-fact correction (listed separately; in `nonStoryCorrections`).**
- `RF_I07_CAST`: Deka commands Thunderbreak from I7 but is missing from the cast. Proposed changes:
  - Add "Lieutenant Erin Deka" to FLEET, in the order Venn, Deka, Jia.
  - Portrait count: 7 → 8; FLEET count: 2 → 3.
  - Add one DISPLAY label.
  - Nothing else changes. Dominion and Selene appear in I7 but were never in this "selected" cast; adding them is your call, not a fact fix.
- The I7 end matter names neither Venn nor Deka in its copy, so it needs no change.

**For COS, outside WR page work.** `characters.json` still calls Abby and Tess sisters; it reaches the I7 cast and end matter (CAN B2).

## Pages

### P01 — dialogue unchanged
- P1 — Wide: the Calm Corridor, restrained and orderly. Survey hulls transit in ordinary formation; anchor beacons and simple vector lines read nominal. *(silent)*
- P2 — Small. Unhurried real ships hold steady, measurable lanes. Nothing is wrong yet. *(silent)*
- P3 — Large. A small reflected glint trails a survey vessel's corrected heading an instant too late. *(silent)*

*Unchanged; silent on purpose.* (0 balloons)

### P02
- P1 — An ordinary survey bridge: the captain at her station, a technician at the instruments, the real transit track steady on the display.
  - CAPTAIN: Reciprocal gap steady. Maintain the survey run.
- P2 — In a polished instrument panel, the technician's reflected hand finishes its reach after his real hand has stopped; both are visible in one frame.
  - TECHNICIAN: Captain. My reflection finished moving after I stopped.
  - CAPTAIN: Don't tell me what it is. Tell me what you measured.
  - TECHNICIAN: Gap, shear, clock. All normal.
- P3 — Small. On the external feed, a second real survey hull starts a needless correction toward the false contact and barely keeps clearance.
  - CAPTAIN: Survey Two, hold your heading!
- P4 — Large. The captain holds steady at the technician's shoulder as he isolates the raw returns.
  - CAPTAIN: Keep your hands where they are. Record everything raw.
  - TECHNICIAN: Do I report the corridor unsafe?
  - CAPTAIN: Report what we saw. Not what it means.

*Three balloons became eight. FP's captain ("Tell me what you measured") sets the issue's discipline, and "Report what we saw. Not what it means." says it without a lecture. The near miss gets an order, not a quip.* (8 balloons)

### P03
- P1 — Veil Market back room. Jex works a route board with three live windows and a list of waiting medical shipments; the uncut survey footage runs on a screen beside it. Naomi stands across the table.
  - JEX: Those three windows brought in the last medical freight.
  - NAOMI: And the survey recorded a contact nobody can verify.
- P2 — Small. Naomi freezes the footage on a real hull and its late return. Jex barely looks.
  - JEX: I could sell a warning. Narrow the windows, charge a premium.
  - NAOMI: Would that make them safer?
  - JEX: No. I said I could sell one.
- P3 — Large. Jex's hand trembles over the send control. He attaches the full survey recording to every window advisory and leaves the bookings live. Naomi doesn't smile.
  - NAOMI: Put the full recording on every window. Let the captains decide.
  - JEX: They'll cancel the clean ones too.
  - NAOMI: Then they'll cancel knowing why.
  - JEX: Full survey on all three. The times stay live.

*"Would that make them safer?" / "No. I said I could sell one." (FP) shows Jex's old trade and his honesty about it in two balloons. The explaining "Don't make their choice for them" is cut. Neither wins: the times stay live.* (9 balloons)

### P04
- P1 — Thunderbreak's command deck. Deka sits in the command chair. Venn works a separate coordination station to one side. Jia compares an Academy operating envelope with the live gap and shear on her field display; Selene sits at a research console with old survey logs.
  - JIA: Gap and shear are normal.
- P2 — On Jia's display: a real survey hull turns after a manual burn, and an apparent return trails the old line. Deka leans in from the chair.
  - JIA: Manual burn. The real hull changes vector. The return follows one-point-seven seconds later.
  - DEKA: Can it move a ship?
  - JIA: Nothing's moved any mass. The delay is in what we're seeing.
- P3 — Admiral Dominion on the command channel screen. Venn stays at her station beside Deka's chair, not behind it; Selene keeps the unmodified measurements on her console. Then the screen goes dark and Venn speaks quietly to Deka.
  - DOMINION: The Admiralty confirms the Commodore's task-group appointment. Lieutenant Deka remains in command. The tribunal finding stands.
  - VENN: I haven't come back for the chair.
  - DEKA: Then let me tell the crew.

*The turn (plan §V2). Deka asks the ship question ("Can it move a ship?") in place of Venn's "A bad inversion?"; Dominion confirms the appointment; Venn's "I haven't come back for the chair." and Deka's "Then let me tell the crew." (FP) keep the ship Deka's. Jia keeps her measurement. Seven balloons.* (7 balloons)

- `summary` → Jia isolates a measurable 1.7-second delay between an actual ship maneuver and a second observed return while ruling out a conventional inversion failure; Dominion confirms Venn's temporary task-group appointment with Deka still in command of Thunderbreak.
- `charactersInline` → Jia Morgan @starsplit.jia.morgan; Lieutenant Erin Deka @starsplit.deka; Commodore Ella Venn @starsplit.ella.venn; Archivist Selene Stormwell @starsplit.selene.stormwell; Admiral Cael Dominion @starsplit.cael.dominion
- `directionInline` → Deka commands Thunderbreak and sits in the command chair; Venn works from a separate coordination station and gives no ship orders. Dominion appears only on the command channel screen. Jia uses standard Academy reciprocal-field models and original timecoded survey samples, without turning a correlation into an explanation. Selene separately preserves sources and competing interpretations at an ordinary research console, not mystical archiving. End without a knowing joke or premature name for the effect.

### P05
- P1 — Tal Corvus service-lift exit. Adult evacuees from the cleared passage move toward a transfer lift and a refugee boarding ramp; Tess waves them on.
  - TESS: Keep the transfer ramp clear.
- P2 — An adult evacuee pulls her hand back from a metal service panel; its reflected image lingers a moment longer. Beside her another adult helps an older passenger with bags.
  - EVACUEE: The reflection didn't move when I did.
- P3 — Tess steers the last evacuee onto the ramp, then crouches at the intact panel, gloved hand held just off it.
  - TESS: Step away from that panel.
  - EVACUEE: Are you scared of it?
  - TESS: Yes. Get aboard.

*Three balloons became five. FP's "Are you scared of it?" / "Yes." lets Tess admit fear in one word and then act on it. The evacuee gets a handle (it was missing).* (5 balloons)

### P06
- P1 — Ashfang's command deck. Billie watches two test feeds side by side: a real weapon discharge on a Shatterforge range, and a false contact that shows no impact.
  - BILLIE: What did the impact scopes record?
- P2 — The officer shows the field plot, unchanged after the shot.
  - OFFICER: Clean discharge. No confirmed strike, debris, or field change.
  - BILLIE: How many rounds?
  - OFFICER: Six.
- P3 — Billie cuts the test feed, frustrated, and holds out her hand for the raw data slate.
  - BILLIE: Then we're firing at a picture. Stop the tests. Send me the raw run.

*Two balloons added: "How many rounds?" / "Six." On a ship that is out of fuel and food, that is Billie's anger about scarcity without a speech. Her "firing at a picture" line is kept.* (5 balloons)

### P07 — dialogue unchanged
- P1 — The full uncut survey recording plays on the Arena Vault screen: long calm stretches and one real close approach. The emissary stands beside it.
  - EMISSARY: Most of the survey run was uneventful.
- P2 — The emissary keeps the calm and recovery segments up while the Fear Mask isolates only the alarming seconds.
  - FEAR MASK: The near miss was real.
  - EMISSARY: The recovery was real too.
- P3 — The Fear Mask gives the order. The chosen clip spreads across plain graphic public feeds; a Shard clearance emblem glows on the control console.
  - FEAR MASK: Broadcast the near miss. Demand clearance before the next Shard departure.

*Unchanged dialogue; it already works ("The recovery was real too.").* (4 balloons)

### P08 — dialogue unchanged
- P1 — Splash. Sunlash leads, Gravefire (its port radiator still scored) guards the rear, and separate refugee skiffs carrying medical cargo fly between them. *(silent)*
- P2 — Small inset: inside a skiff, ordinary passengers sit among medical cases. *(silent)*
- P3 — Small inset: escorts and skiffs correct together; delayed apparent returns begin to share their timing. *(silent)*

*Unchanged; silent on purpose.* (0 balloons)

### P09
- P1 — Sunlash's bridge. Mirrored lights drift past the canopy. Naomi looks up at them, caught for a moment by how beautiful they are. *(silent)*
- P2 — Her pilot points at the plot: a real refugee skiff is shifting toward an unverified contact.
  - PILOT: Skiff Three is correcting toward an unconfirmed return.
  - NAOMI: Give them our real position.
- P3 — Naomi marks Sunlash's confirmed vector for the skiff; Skiff Three's pilot is heard over the radio only.
  - SKIFF THREE (RADIO): I have children aboard.
  - NAOMI: I know. Give me your last turn back. Slowly.

*Two balloons became four. The silent first panel carries Naomi's wonder. FP's "I have children aboard." / "I know." puts the stakes in the skiff; Naomi gives orders, not jokes, because the skiff is in danger.* (4 balloons)

### P10
- P1 — Gravefire's command deck; the port-radiator warning still glows. A crew member points at the starboard optical feed.
  - CREW: There's a second Gravefire off starboard.
- P2 — Small. On the plot a second, apparent Gravefire holds the cutter's old heading after the real ship has corrected.
  - CREW: It kept our old heading.
  - TESS: Then it's not our position.
- P3 — Large. Tess turns her back on the duplicate and checks the skiff plot.
  - TESS: Where are the skiffs?
  - CREW: Inside our spacing. All of them.
  - TESS: Stay on them.

*Tess's care is a question ("Where are the skiffs?"), and she turns her back on the duplicate. The crew member gets a handle (it was missing).* (6 balloons)

### P11
- P1 — Thunderbreak's command deck. Jia shows verified hull positions beside duplicated apparent contacts as the convoy burns in unison. Deka in the command chair; Venn at her coordination station.
  - JIA: When the convoy burns together, the late returns tighten. Guidance is treating them as hulls.
  - DEKA: You know that, or believe it?
  - JIA: Believe.
- P2 — Small exterior inset: two real skiffs closing on each other, while the formation plot behind Deka still shows clear.
  - DEKA: Actual separation?
  - JIA: Two real skiffs converging. The plot still calls it clear.
- P3 — Large. Venn opens a channel to Naomi, who appears on Sunlash's comm display (she is not aboard Thunderbreak).
  - VENN: Naomi, can you split their timing?
  - NAOMI: I can. Each ship keeps its own navigation. Nobody burns on the count.

*Venn arc (plan §V2): "Actual separation?" moves to Deka; Venn keeps the cross-faction request to Naomi. FP's "Believe, or know?" / "Believe." is Jia's refusal to guess. Seven balloons.* (7 balloons)

- `charactersInline` → Jia Morgan @starsplit.jia.morgan; Lieutenant Erin Deka @starsplit.deka; Commodore Ella Venn @starsplit.ella.venn; Captain Naomi Sol @starsplit.naomi.sol
- `directionInline` → Thunderbreak physically contains only Jia, Deka and Venn; Deka commands from the chair and Venn works a separate coordination station. Naomi is on Sunlash, appearing solely on a ship-to-ship video or audio communications display. Establish the hazard from two confirmed real hulls drifting toward collision while their automated formation display is contaminated by apparently valid returns. Jia has a testable correlation, not a solved physical model. Venn accepts Naomi's practical judgment; nobody shuts down anchors or all navigation displays.

### P12 — dialogue unchanged
- P1 — Wide, the geometry of P08: civilian hulls nearly converging under the false formation solution. *(silent)*
- P2 — Small staggered inserts: different engines and different pilots fire at different moments; their vectors pull apart. *(silent)*
- P3 — Large exterior: the real hulls separate while delayed apparent returns carry on along the obsolete headings, still faintly visible. *(silent)*

*Unchanged; silent on purpose.* (0 balloons)

### P13
- P1 — Sunlash's bridge. Naomi works her flight controls and the convoy channel.
  - NAOMI: Blue Two, hold the burn. Skiff Three, coast.
  - SKIFF THREE (RADIO): We're losing the escort formation!
  - NAOMI: On purpose. You're allowed to hate it.
- P2 — Small inset: Tess on Gravefire's bridge confirms her burn timing over comms.
  - TESS: Gravefire's off your count. The real skiffs are separating.
- P3 — Large. A real-skiff separation readout clears, the reported positions now matching the ships outside.
  - NAOMI: Keep them on separate clocks until we're clear.

*Two balloons added from FP. "On purpose. You're allowed to hate it." is Naomi's register in the one form allowed in danger: reassurance, not a joke.* (5 balloons)

### P14 — dialogue unchanged
- P1 — Inside a refugee skiff, adults crowd a viewport as false reflections throw off their sense of distance. *(silent)*
- P2 — An adult cabin lead seats people and straps down fragile medical cases; a passenger reluctantly sits. Tess's voice comes over a small working speaker.
  - TESS: Cabin crews, get everyone seated. Use the passenger channel; pilots keep the flight frequency.
- P3 — Back on Gravefire: the flight frequency is quiet, and Tess's pilots make their staggered corrections. *(silent)*

*Unchanged dialogue; it already works.* (1 balloons)

### P15 — dialogue unchanged
- P1 — Wide: Sunlash, Gravefire and the refugee hulls move apart on independent vectors toward the receiving berths. *(silent)*
- P2 — Small insert: the last real skiff beside one late apparent return following the old common line. *(silent)*
- P3 — Large. The last real skiff clears; its pilots sag with relief. *(silent)*

*Unchanged; silent on purpose.* (0 balloons)

### P16
- P1 — Veil Market council hall. Jex watches the convoy's confirmed arrival pictures; beside them, the raw run still shows unverified returns. His scribe waits with a slate.
  - JEX: Close all three Calm Corridor listings.
  - SCRIBE: That's every paid booking.
- P2 — Jex cancels the three windows on his slate and authorizes the credits; the cargo reservations gray out one by one.
  - JEX: Refund them. Attach the crews' raw recordings.
  - SCRIBE: The medical shipments behind them have no other route.
- P3 — The scribe holds up the list of waiting orders and medical freight. Jex doesn't joke.
  - SCRIBE: Would you fly one?
  - JEX: Not with passengers.
  - JEX: Send the clinics the same footage. I'll call when I have a route.

*Cut the explaining "I watched that run hoping I'd find one opening I could trust." "Would you fly one?" / "Not with passengers." carries the decision. The scribe's lines now carry the handle already in the page cast.* (7 balloons)

### P17 — dialogue unchanged
- P1 — Arena Vault. On screen, the uncut crossing evidence: a successful arrival beside the earlier near-miss telemetry. The emissary reports to the Fear Mask.
  - EMISSARY: The convoy made it. Their captains are circulating the telemetry.
  - FEAR MASK: One crossing is not a safe operating standard.
- P2 — The emissary shows a plain graphic map of Shard captain clearances; seven remain aligned with Abby.
  - EMISSARY: Saville's seven captains won't surrender their departure clearances.
- P3 — The Fear Mask gives its answer; the emissary's face shows what it will cost.
  - FEAR MASK: Then challenge who has the right to issue them.

*Unchanged dialogue; it already works.* (4 balloons)

### P18 — dialogue unchanged
- P1 — Wide berth arrival: Sunlash, Gravefire and each real skiff come in with visibly imperfect spacing. *(silent)*
- P2 — Small. Adults help one another off the skiffs and pass medical cases into waiting workers' hands. *(silent)*
- P3 — Large. A survivor glances back toward ordinary open space, still uneasy on safe flooring. *(silent)*

*Unchanged; silent on purpose.* (0 balloons)

### P19 — dialogue unchanged
- P1 — From Gravefire, Tess checks the last docking indicator, then walks down to the receiving gangway. *(silent)*
- P2 — The evacuee from P05, carrying the same modest luggage, stops Tess among people unloading medical cases.
  - EVACUEE: There are three more skiffs waiting at Tal Corvus.
- P3 — Close two-shot: Tess and the evacuee. No triumph.
  - TESS: How many people?

*Unchanged dialogue; it is the issue's best ending ("How many people?").* (2 balloons)
