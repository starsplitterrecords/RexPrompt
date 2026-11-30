# Rex Fleet Issue 8: punch-up proposal (OPS-0060, WR)

**Status: proposal for publisher approval (Option B). Nothing is compiled.** Base: origin/main `a0bc606f`. Machine-readable version: `rex-fleet-i08.json`.

1. **Pages.** Dialogue changes on 10 of 12 story pages. P06 keeps its one line (it gains a silent Abby beat) and P09 stays silent. All 12 pages move to clean panel mode, with drawable actions and every line assigned to a panel. Most pages carry 7–8 balloons. The exceptions are by design: P06 (1, a fight), P07 (5) and P09 (silent).
2. **Three best improvements.**
   - P04: Pike asks "And if I'd refused you?" Tess: "I might have taken them anyway." Pike: "There. That's what I came for."
   - P08, after the yield: Pike says "Winning doesn't fix it." and Tess answers "I know that too."
   - P11: Venn says "You didn't need me for that." and Deka answers "No."
3. **Plan items applied.**
   - Venn arc (CAN §V2). On P07, "Weapons?" and "Inspect it." move to Deka. On P03 and P11, Deka is in the chair, Venn's lines are unchanged, and Deka turns them into ship orders.
   - Defects. P01's order is fixed: Raid now speaks after Tess accepts. Speaker labels are normalized to short names. Selene's P11 line now keeps the two declarations separate, as the protected fact requires.
   - Continuity. Gravefire's radiator damage shows in the P12 arrival. Tess's left forearm is injured on P06 and bandaged on P10 and P12. None of FP's four "sister" lines is used.
4. **You decide.** Nothing new. The Venn arc follows your 2026-11-30 decision.
5. **Verified.** I applied this JSON to a scratch copy outside the repo and ran the real assembler (`tools/assemble_recipes.cjs`).
   - All 17 units assemble.
   - On every story page, every dialogue line starts with "Panel N —" and matches the proposal verbatim.
   - Cover, editorial opening, end matter and teaser are byte-identical to the current recipes.
   - `tools/validate_rex_fleet.py` and `node tools/test_prompt_assembly.cjs` pass on the scratch copy.

**Cover/editorial/cast/teaser: protected-fact corrections only (in `editorialCorrections`).**
- `RF_I08_CAST` adds Lieutenant Erin Deka under FLEET, after Venn (CAN §B4.1): the count goes from 6 to 7, plus the FLEET line, the DISPLAY label and `charactersInline`.
- The cover, opening, end matter and teaser need nothing. The end-matter caption ("Venn keeps Fleet power from turning Shard politics…") is still true.

**For COS, outside WR page work.** Deka has no Keeper reference yet (CAN §D). After this pass she appears on three I8 pages.

## Pages

### P01
- P1 — Shardfall captains' chamber. Pike sets a warped, twice-patched pressure plate on the table in front of the Raid Mask's seat. Tess stands across from him; Abby a step to one side; the assembled captains on the benches; two tired Broken Oath veterans behind Pike.
  - PIKE: My crew slept two nights in pressure suits.
  - TESS: I heard.
  - PIKE: You heard. You didn't come.
- P2 — Small. Close on Tess's eyes going to the double patch on the plate's edge.
  - TESS: I sent a mechanic.
  - PIKE: With one borrowed welder.
- P3 — Large. Pike turns to the witnesses' benches and points at Tess. Abby starts forward; without looking at her, Tess raises one hand and Abby stops.
  - PIKE: Captain's challenge. Banks and me. Before witnesses.
  - TESS: I'll fight.
- P4 — The Raid Mask, unmoving in its seat, recognizes the contest. Captains on both benches look unconvinced; Abby's seven stand apart, together, near her.
  - RAID MASK: Whoever yields loses the floor at Shardfall.

*Fixes the order defect: Raid now recognizes the contest after Tess accepts. Pike's grievance is shown with FP's plate and "You heard. You didn't come." Abby's explaining line is gone; she is stopped by Tess's raised hand instead, which shows both the friendship and Tess's own choice.* (8 balloons)

### P02
- P1 — Veil Market ration hall. Long queue beside understocked shelves; a small duel feed draws a few eyes while workers keep counting crates. Naomi and Jex arrive at the distribution counter.
  - JEX: Put a fight on a screen and a hungry room forgets it hasn't eaten.
  - NAOMI: Ask the woman at the front if she's forgotten.
- P2 — Naomi counts pallets against her slate. A tired market worker shows Jex a pictorial cargo trace.
  - NAOMI: There should be eighteen pallets.
  - JEX: Twelve came off the ship.
  - NAOMI: Lost on the way?
- P3 — Close on Jex following the trace to a buyer mark he can't identify.
  - JEX: Bought off the manifest before it docked. Paid in full, up front.
  - NAOMI: So?
  - JEX: Nobody pays up front.
- P4 — Jex pockets the record. Naomi has already turned back to the queue and is taking a crate from a worker's arms. *(silent)*

*FP's opening (fight versus hunger) split between Jex and Naomi, with Naomi's needle pointed at the right target. "I don't know by whom" became "Nobody pays up front": Jex's transactional instinct finds the clue without stating it.* (8 balloons)

### P03
- P1 — Thunderbreak's bridge. Deka in the command chair; Venn at the task-group coordination station. A small live duel image sits beside the large civilian-lane display. An officer at tactical.
  - OFFICER: Pickets want the civilian lane closed until the Shard captains settle this.
- P2 — The officer marks a position behind Broken Oath's empty berth on the display.
  - OFFICER: Or we slip a cruiser behind Broken Oath while her captain's on the floor.
  - DEKA: And call it a coincidence?
- P3 — Venn's eyes stay on the freighters already committed to the crossing, not on the duel feed.
  - VENN: Freighters are already in it.
  - OFFICER: First freighter's almost on our line.
- P4 — The two Fleet pickets hold position and the freighters keep coming. Deka turns to the helm.
  - VENN: Hold the pickets. Keep the crossing open.
  - DEKA: Helm, hold station.

*Venn's lines are unchanged (CAN §V2, direction only). Deka is in the chair and gets FP's officer proposal to answer: "And call it a coincidence?" is her deadpan, and "Helm, hold station." turns Venn's objective into the ship's order.* (7 balloons)

- `charactersInline` → Commodore Ella Venn, Officer, Lieutenant Erin Deka

### P04
- P1 — Shardfall duel floor, witnesses at the rail; two exhausted Broken Oath veterans among them. Tess hands her much-repaired jacket to an attendant as Pike steps into the circle.
  - PIKE: Broken Oath pulled that tug clear. My crew went back to a ship leaking coolant.
- P2 — Tess faces him and doesn't look away.
  - TESS: I signed your plates over to Auric. Their shelter wall was failing.
  - PIKE: You decided to pay. My crew didn't.
  - TESS: Yes.
- P3 — Small. Pike, close, quiet enough that the rail can't hear.
  - PIKE: And if I'd refused you?
  - TESS: I might have taken them anyway.
- P4 — Large. Both draw their practical short blades. Pike almost nods.
  - PIKE: There. That's what I came for.

*Eight balloons of argument cut to seven with a turn. FP's "I might have taken them anyway" is the admission Pike wanted, and his "That's what I came for" starts the fight with no put-down. Tess concedes and still doesn't apologize, as the direction asks.* (7 balloons)

### P05
- P1 — Veil Market service doors. The crowd presses on a stalled distribution door; a worker hauls an older man up off the floor; a parent shields a bag of supplies with her body. *(silent)*
- P2 — Halev points Naomi along the row of doors: Four blocked, Six jammed, Five shut but working.
  - HALEV: Four's blocked. Six won't move.
  - NAOMI: Five?
  - HALEV: Opens. Nobody to hold it.
- P3 — Small. Naomi waves half her escort crew off the unloading ramp toward Door Five. Behind them pallets sit idle on the ramp.
  - NAOMI: Half of you, off the ramp. With me.
  - HALEV: Then who's unloading?
  - NAOMI: The other half. Slower.
- P4 — Large. Door Five open; the crush eases into a single slow lane. A woman at its head, holding the older man's arm, looks at Naomi; the food line beyond is still long.
  - WOMAN: And if there's nothing left when we get there?
  - NAOMI: There may not be. Take ten through. Slowly.

*The cost (idle pallets) is now drawn and spoken in four words. FP's woman gets the question Naomi can't answer, and Naomi doesn't promise food she hasn't got. No quip while the crush is live.* (8 balloons)

- `charactersInline` → Captain Naomi Sol, Governor Chris Halev, Woman

### P06 — dialogue unchanged
- P1 — Duel floor. Pike works the ring like a showman, one hand up to the crowd, hiding a practiced short-blade feint in the other. *(silent)*
- P2 — Pike's blade catches Tess's left forearm in a shallow, restrained slash. Among the witnesses Abby takes half a step forward and stops herself. *(silent)*
- P3 — Small. Tess shifts her grip and stance to guard the cut arm.
  - PIKE: That arm won't last.
- P4 — Pike holds the center. Tess circles, measuring the distance, looking for a way inside his reach. *(silent)*

*Dialogue unchanged (speaker label normalized to "Pike"). Added one silent beat: Abby's half-step, from FP. She watches as a friend and doesn't interfere as a captain.* (1 balloons)

- `charactersInline` → Oren Pike, Tessa Banks, Abby Saville

### P07
- P1 — Thunderbreak's bridge. Deka in the command chair, Venn at the coordination station. A junior officer follows the duel on a small display; on the main display a Fleet picket angles toward a Shard repair tug near the civilian corridor.
  - OFFICER: Shard tug crossing our exclusion arc. No clearance.
- P2 — Deka leans toward the tug's image; it shows no active weapons.
  - DEKA: Weapons?
  - OFFICER: None active. The picket can turn it around.
- P3 — Venn looks past the tug to the blockade line behind it.
  - VENN: Don't send it back into that blockade.
  - DEKA: Inspect it. Picket escorts it in.
- P4 — The picket stands clear as the tug enters an inspection approach. At the edge of the frame, on the small display, the duel continues. *(silent)*

*Venn arc (CAN §V2): "Weapons?" and "Inspect it." move to Deka; Venn keeps "Don't send it back into that blockade." Summary, visual priority and direction updated to match.* (5 balloons)

- `charactersInline` → Commodore Ella Venn, Officer, Lieutenant Erin Deka
- `summary` → As the duel continues on a secondary screen, Venn keeps an unarmed Shard repair tug from being driven back toward the blockade and Deka orders it inspected instead; Fleet coercion becomes a concrete command choice, not a verbal analogy.
- `pageLayout.visualPriority` → Show the human and spatial pressure quietly: As the duel continues on a secondary screen, Venn keeps an unarmed Shard repair tug from being driven back toward the blockade and Deka orders it inspected instead; Fleet coercion becomes a concrete command choice, not a verbal analogy.
- `directionInline` → Avoid a verbal 'we use battleships' morality lesson. The equivalent coercive power is established by visible ship movement: Venn sets the objective and Deka gives Thunderbreak's order. Do not invent ship markings or status labels; no named vessel redesign.

### P08
- P1 — Pike overcommits toward what looks like a winning angle. Tess slips inside, takes his blade with her good hand and drops him, keeping her cut left forearm tucked. *(silent)*
- P2 — Close: Tess's blade at Pike's throat; her injured arm trembles.
  - PIKE: Finish it.
- P3 — Small. Tess holds a painful, controlled pin and does not strike.
  - TESS: Yield.
- P4 — Large. Pike searches the faces around the ring, finds no rescue, and says it aloud.
  - PIKE: I yield.
- P5 — Tess steps back and offers a hand; Pike gets up without taking it and picks up his warped pressure plate. Some undecided captains drift toward Abby's side of the chamber; others stay with Raid.
  - PIKE: My crew still has a leaking berth.
  - TESS: I know.
  - PIKE: Winning doesn't fix it.
  - TESS: I know that too.

*Hinge kept exactly ("Finish it." / "Yield." / "I yield."). FP's aftermath added in the last panel: two flat "I know"s that refuse a victory. Pike keeps his grievance and gets no applause.* (7 balloons)

### P09 — dialogue unchanged
- P1 — Veil Market ration hall. The duel feed shows Tess standing and Pike yielded. A few people pause; most keep moving food and helping those hurt in the crush. *(silent)*
- P2 — Halev's workers keep the second distribution lane open; a tired civilian takes a ration bag. *(silent)*
- P3 — Beyond the active line the shelves are nearly bare. A worker chalks a pictorial Gravefire route mark beside a useful arrow; no words. *(silent)*

*Silent by design; unchanged apart from clean-mode actions.* (0 balloons)

### P10
- P1 — Captains' chamber after the duel. Tess comes back in with her left forearm bandaged and her jacket over one shoulder. Abby faces the Raid Mask instead of celebrating; the seven stand apart as their own bloc.
  - EMISSARY: Two more captains refused muster. Neither was among Saville's seven.
- P2 — Two captains stand at the benches; their crews and families crowd the chamber edge.
  - RAID MASK: Freeze their berths and fuel.
  - CAPTAIN: Those berths are paid for.
  - RAID MASK: Pending review.
- P3 — Small. Raid's attendants lock the berth-control panel. The first captain turns to Abby.
  - CAPTAIN: Don't tell them we're yours now.
  - ABBY: I wasn't going to.
- P4 — Large. Abby walks to the displaced crews and holds out her hand for their slate. Tess watches the new responsibility land on her.
  - ABBY: Show me your stores. I'll ask who has room.

*FP's "Don't tell them we belong to you" keeps the two captains independent, and Abby asks other captains rather than commanding them. Raid's "Pending review." is calm, institutional menace.* (7 balloons)

- `charactersInline` → Silent Triarch — Raid, Abby Saville, Tessa Banks, Emissary, Captain

### P11
- P1 — Thunderbreak's bridge. Deka in the command chair, Venn at the coordination station; Selene checks two new captain declarations against the seven Gate refusals on physical records and telemetry.
  - SELENE: Two new refusals. The seven from the Gate are unchanged.
- P2 — An officer marks a Fleet-controlled anchorage on the display.
  - OFFICER: We could bring them under Fleet escort.
- P3 — Venn shakes her head. Deka turns to the officer.
  - VENN: They haven't asked us. Clear the departure lane.
  - DEKA: Pickets off the lane. Log safe passage for any ship that asks.
- P4 — The display: the two Shard ships independent, Thunderbreak's pickets holding position clear of the lane. Selene files; Venn looks at Deka.
  - SELENE: Filed apart from the seven. Timestamped.
  - VENN: You didn't need me for that.
  - DEKA: No.

*Venn's two lines kept (her rise: she won't fold the defectors under Fleet). Deka turns them into orders. Selene's line now matches the protected fact (declarations kept separate). FP's "You didn't need me for that." / "No." closes on the new command relationship.* (7 balloons)

- `charactersInline` → Commodore Ella Venn, Archivist Selene Stormwell, Officer, Lieutenant Erin Deka
- `directionInline` → This is Thunderbreak, not the Relic Court. Selene handles evidentiary provenance; Venn sets the task-group objective; Deka commands Thunderbreak and gives the ship's orders. Non-intervention has a tangible tactical consequence and is not a speech praising the Shards. Preserve each faction's autonomy and visual identity.

### P12
- P1 — Tal Corvus berth, the following day. Gravefire settles in, its buckled port radiator still unrepaired. *(silent)*
- P2 — Inhabited warrens near a changed clinic access. A child chalks a crude Gravefire mark and route arrows on the wall.
  - CHILD: My mother's at the lower clinic. People keep going upstairs.
- P3 — Tess, left forearm bandaged, crouches and sees the old arrow points at a closed door. The child is looking at the bandage.
  - CHILD: Did the other captain do that?
  - TESS: Yes.
  - CHILD: Did you win?
  - TESS: He yielded.
- P4 — Tess holds the chalk and a small supply bundle while the child corrects the arrow. A nearby adult thanks the child with a glance; Tess looks worn out.
  - TESS: Show me where it needs to go.
  - CHILD: Here. Hold my chalk.

*The child's question replaces the explaining arrow lines. "He yielded." answers "Did you win?" without saying it settled nothing. Gravefire's radiator damage is back in the arrival panel (CAN §D). FP's "sister" lines are not used.* (7 balloons)
