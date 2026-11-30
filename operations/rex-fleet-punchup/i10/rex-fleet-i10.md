# Rex Fleet Issue 10: punch-up proposal (OPS-0060, WR)

**Status: proposal for publisher approval (Option B). Nothing is compiled.** Base: origin/main `a0bc606f`. Machine-readable version: `rex-fleet-i10.json`.

1. **Pages.** Dialogue changes on 14 of 30 story pages. The other 16 are unchanged:
   - Ten silent action pages: P01, P07, P09, P12, P14, P19, P21, P24, P25 and P30.
   - Six pages that already work: P03, P15, P22, P26, P28 and P29.

   All 30 pages move to clean panel mode. Two pages that were silent now carry a few balloons: P02 (3) and P17 (2). Talk pages carry 4–8 balloons.
2. **Three best improvements.**
   - P27: Tess, on the comm, says "You had a choice." Venn answers "Yes." There is no defense and no apology.
   - P08: the officer says "That's not a course correction." Pike: "I know what a course correction is." Officer: "Then I'm asking for one."
   - P13: Abby says "Tess, the crown's yours." Tess: "I'm not thanking you yet." Abby: "Then open it fast."
3. **Plan items applied.**
   - Panel mapping. Every page with "Panel N" notes pointing at panels that don't exist is remapped: P04, P05, P06, P08, P10, P11, P13, P16, P18 and P20. P23's out-of-order mapping is fixed too.
   - Venn arc (CAN §V2):
     - P04: Deka gives "Keep our shields on their exit."
     - P11: Deka answers Tess with "You've got it."
     - P20: Venn says "Cover the skiff." and Deka gives "Helm, bring us around. Shields to the skiff." "Abby knows what we're covering." becomes a silent Abby inset, and Venn is now in the panel.
     - P23 and P27: Venn keeps the lock record and the open search sector.
   - Cast gaps. P11 gains the Civilian. Tess joins P13, P17 and P27.
   - Continuity:
     - Tess's left-forearm bandage on every Tess page.
     - Gravefire's radiator damage at P19.
     - Jex still slowed by his wound at P05.
     - The relay purchase stays "a lead, not proof": the line that explained it ("Whoever paid for them knew…") is cut.
     - No FP "sister" lines are used.
4. **You decide.** P27 adds FP Scene 10's Tess–Venn confrontation in compressed form (Tess on the comm; four new balloons). It opens a Tess–Venn strain that the I11–I12 recipes do not currently address. Keep it, or return P27 to Venn and Tactical only?
5. **Verified.** I applied this JSON to a scratch copy outside the repo and ran the real assembler.
   - All 35 units assemble.
   - Every story-page dialogue line starts with "Panel N —" and matches the proposal verbatim.
   - Cover, opening, end matter and teaser are byte-identical.
   - `validate_rex_fleet.py` and `test_prompt_assembly.cjs` pass; the P28 Sera check still holds.

**Cover/editorial/cast/teaser: protected-fact corrections only (in `editorialCorrections`).**
- `RF_I10_CAST` adds Lieutenant Erin Deka under FLEET, after Venn: the count goes from 8 to 9.
- The end matter's "Venn must choose who gets the last shield" is still true, because Venn chooses the objective and Deka executes it. No change.

**For COS.**
- As in I8, Deka has no Keeper reference yet. In I10 she appears on P04, P11, P20 and P27.
- `RF_I10_CAST` lists no Halev, although he appears on P05, P06 and P28. That is not a protected-fact error, so it is left alone.

## Pages

### P01 — dialogue unchanged
- P1 — Dawn over Shatterforge: maintained industrial towers and working bridges; workers and families on the terraces under the cycling service vents. *(silent)*
- P2 — Small. The lower-run vents feeding the manually releasable crown outlet. *(silent)*
- P3 — Large. Beyond the outlet, a wide empty canyon; below it, on the opposite side, crowded inhabited evacuation terraces. *(silent)*

*Silent by design; unchanged apart from clean-mode actions.* (0 balloons)

### P02
- P1 — Tribute halls, late afternoon. Independent skiffs load in orderly but thickening lines; Triarch attendants steer families toward regime lifts. *(silent)*
- P2 — Small. An attendant tries to split a family toward a Triarch lift; one adult keeps a firm grip on an elderly relative's arm.
  - ATTENDANT: Triarch lift. This way.
  - ADULT: Not without him.
- P3 — Large. A technician acknowledges an amber heat warning on a vent panel; the service vents are still open and cycling.
  - TECHNICIAN: Running hot. Still cycling.

*Was silent. Three short balloons give the human stakes and set up the sabotage: the vents work until the next page.* (3 balloons)

- `charactersInline` → Attendant, Adult, Technician

### P03 — dialogue unchanged
- P1 — Wind-lashed dock gantry. Abby, overseeing civilian exits, looks down at occupied terraces below the Triarch vent station. *(silent)*
- P2 — The Fear-mask emissary gives the order at the vent station; the technician hesitates, then keys the authenticated code.
  - EMISSARY: Seal the service vents.
  - TECHNICIAN: The furnaces are still running.
- P3 — Small. Hot shutters slam shut across inhabited levels; indicators go red.
  - EMISSARY: The families will use our lifts.
  - ABBY: They have independent skiffs.
- P4 — Large. Abby strides to the emissary as people below find themselves trapped.
  - EMISSARY: Then they'll change their plans.
  - ABBY: Open those vents.

*Dialogue unchanged; it is already menace, with no threat spoken ("Then they'll change their plans."). Clean-mode actions only.* (6 balloons)

### P04
- P1 — Thunderbreak's bridge, late afternoon. Deka in the command chair, Venn at the coordination station, Tactical at the board, which is crowded with military contacts.
  - TACTICAL: Pike's across the mouth. Ashfang's near the bays. Scythe's over the forges.
- P2 — Small. Venn's eyes go to the occupied exits, not to the broadcast vessel.
  - VENN: Are the civilian skiffs loading?
  - TACTICAL: First wave is in the bays.
- P3 — Large. Deka gives the order; Thunderbreak's shield arc swings over the evacuation mouth.
  - DEKA: Helm, ease us toward the mouth. Keep our shields on their exit.

*Fixes the broken panel mapping (a line pointed at a fourth panel). Venn arc: the shield order moves to Deka; Venn keeps her question. Direction updated.* (4 balloons)

- `charactersInline` → Tactical, Commodore Ella Venn, Lieutenant Erin Deka
- `directionInline` → LATE AFTERNOON on Thunderbreak, continuous with the lockdown. Tactical sees Pike crossing evacuation traffic, Ashfang close to the bays and Scythe over the industrial Spire. Venn checks the loaded skiffs; Deka orders a shield arc onto the civilian mouth. Maintain existing Thunderbreak command geography.

### P05
- P1 — Auric governor chamber. Halev and Naomi over a display of crowded receiving berths.
  - HALEV: If Tal Corvus empties all at once, Auric won't have the berths.
  - NAOMI: If we tell them to wait, they'll wait under a furnace.
- P2 — Jex, slowed by his dressed stab wound, stops on one account in a vent-relay purchase.
  - JEX: The account that bought my stabbing also bought Shatterforge vent relays.
  - HALEV: When?
- P3 — Jex turns the ledger toward them.
  - JEX: Three days ago.

*Fixes the broken mapping. Cut "Whoever paid for them knew these families might have to run": the date says it, and the fact stays a lead, not proof. Naomi's "they'll wait under a furnace" is from FP.* (5 balloons)

### P06
- P1 — Naomi moves the outbound skiff slots forward on the board; Halev beside her.
  - NAOMI: Bring the first skiffs forward.
  - HALEV: Into what? Tal Corvus families are still in the freight hall.
  - NAOMI: Then ask them to help make room.
- P2 — Small. Halev, tired, gives way; staff start carrying cots and supplies into the east concourse.
  - HALEV: You make every simple refusal sound impossible.
  - NAOMI: The simple ones are usually wrong.
- P3 — Large. Jex sends the matching payment record to Thunderbreak.
  - JEX: Venn gets the purchase trail. We still need the lock record.

*Fixes the broken mapping. FP's Halev/Naomi exchange is the issue's one piece of witty contrast, and it belongs to Naomi. Jex's line kept; it marks the lead as not yet proof.* (6 balloons)

### P07 — dialogue unchanged
- P1 — Broken Oath crosses the evacuation mouth with the Spire behind it. *(silent)*
- P2 — Small. Two crowded civilian skiffs hold position behind its hull. *(silent)*
- P3 — Large. Bay workers wave at the ship and its camera drones to clear their exit. *(silent)*

*Silent by design; unchanged apart from clean-mode actions.* (0 balloons)

### P08
- P1 — Broken Oath command. Pike frames the broadcast shot on a monitor.
  - PIKE: Keep the Spire behind us.
- P2 — Small. An officer shows the two blocked skiffs and the heat plume turning.
  - OFFICER: Two skiffs are waiting on our hull. The plume's shifting.
  - PIKE: Move the drones. I want the whole civilian line behind us.
  - OFFICER: That's not a course correction.
- P3 — Large. The drones move aside; Broken Oath stays across the approach.
  - PIKE: I know what a course correction is.
  - OFFICER: Then I'm asking for one.
  - PIKE: After the first pass.

*Fixes the broken mapping. FP's officer exchange ("Then I'm asking for one.") shows Pike's choice without making him a buffoon and seeds the heat strike.* (7 balloons)

### P09 — dialogue unchanged
- P1 — Ashfang sweeps close past occupied bay doors. *(silent)*
- P2 — Small. Engine wash knocks a worker off his feet; a loaded skiff slews toward a steel support. *(silent)*
- P3 — Large. A frightened civilian pilot catches the skiff a hand's width from impact. *(silent)*

*Silent by design; unchanged apart from clean-mode actions.* (0 balloons)

### P10
- P1 — Ashfang command. Billie watches the skiff struggle in her ship's wake; an officer reads the occupancy.
  - OFFICER: Bay Three has forty-two people aboard.
- P2 — Small. Billie, cold, gives the order.
  - BILLIE: Back us off the door.
  - OFFICER: We have room for another pass.
  - BILLIE: They don't.
- P3 — Large. Ashfang pulls back enough for loading to resume.
  - OFFICER: I thought you wanted them running.
  - BILLIE: I do. Not cooked.

*Fixes the broken mapping. Kept "I do. Not cooked." FP's "They don't." adds one cold beat before it.* (6 balloons)

### P11
- P1 — Lower runs. Tess, left forearm still bandaged, and workers force a jammed blast door while crews load skiffs behind them.
  - TESS: Skiffs first. Bags later.
- P2 — Small. A woman with burned hands grabs Tess's sleeve; behind her a search crew turns back down the south stair.
  - CIVILIAN: My husband Arun's in the lower run. He said five minutes.
  - TESS: Search crew, south stair. Bring him to Bay Two.
  - CIVILIAN: You can't hold a ship for him.
  - TESS: I'm not. Go to the staging berth.
- P3 — Large. Tess opens the passage for the skiffs and calls Thunderbreak on her wrist comm. Small inset: Deka in Thunderbreak's command chair, answering.
  - TESS: Thunderbreak, I need your shield at the mouth.
  - DEKA: You've got it.

*Fixes the broken mapping and the cast gap (Civilian). Venn arc: Deka answers the shield request; Venn leaves the cast. FP's "He said five minutes" and "I'm not." keep Tess plain and tender.* (7 balloons)

- `charactersInline` → Tessa Banks, Lieutenant Erin Deka, Civilian
- `pageLayout.visualPriority` → Focus visual weight on panel 3: Tess opens passage for the skiffs and calls Thunderbreak. Smaller beats remain fully readable.

### P12 — dialogue unchanged
- P1 — Forge canyon. Scythe, its prior scars visible, reaches the crown exhaust outlet. *(silent)*
- P2 — Small. The manual relief: it can open, but its line points at the occupied bays. *(silent)*
- P3 — Large. Scythe's broad shield lattice swings into line to throw the exhaust into the empty canyon. *(silent)*

*Silent by design; unchanged apart from clean-mode actions.* (0 balloons)

### P13
- P1 — Scythe's command spire. Abby and Helm over a display of the locked powered shutters and the manual relief route.
  - HELM: Triarch code has the shutters. Manual relief still works.
  - ABBY: If Tess opens it?
- P2 — Small. Helm traces the plume line onto the loading bays.
  - HELM: It burns the loading bays. Unless our shield takes the exhaust.
  - ABBY: How long?
  - HELM: Maybe a minute. We could lose the drives.
- P3 — Large. Scythe crews lock an industrial tether to the hardpoints. Abby gives the order; inset, Tess on comm at the lower runs, bandaged forearm.
  - ABBY: Put us across it. Tess, the crown's yours.
  - TESS: I'm not thanking you yet.
  - ABBY: Then open it fast.

*Fixes the broken mapping. FP's Abby–Tess call gives the page its signature ("I'm not thanking you yet."); FP's sister framing is dropped.* (8 balloons)

- `charactersInline` → Helm, Abby Saville, Tessa Banks

### P14 — dialogue unchanged
- P1 — Splash. Scythe descends beside the vent lip of the crown outlet. *(silent)*
- P2 — Inset. Industrial tethers lock to the service hardpoints. *(silent)*
- P3 — Inset. Shield arcs cover the occupied terraces; Tess's crew climbs toward the manual release. *(silent)*

*Silent by design; unchanged apart from clean-mode actions.* (0 balloons)

### P15 — dialogue unchanged
- P1 — Broken Oath command. The camera drones swing their lenses toward Scythe's rescue. *(silent)*
- P2 — Small. Pike sees civilian craft still waiting behind his ship.
  - PIKE: What's Scythe doing?
- P3 — Large. Broken Oath begins a late turn as the plume closes in.
  - OFFICER: Shielding the manual relief. We're still across the skiffs.
  - PIKE: Get us clear.

*Dialogue unchanged; "Get us clear." is enough. Clean-mode actions only.* (3 balloons)

### P16
- P1 — Ashfang command. Billie reads the authenticated Fear-mask code on Abby's record.
  - OFFICER: Fear-mask code. Abby's record is authentic.
  - BILLIE: And we're ordered to hold the bays?
  - OFFICER: Independent departures, yes.
- P2 — Small. Billie gives the order; the officer's hand stays on the unanswered Triarch channel.
  - BILLIE: Clear the lane. Push those drones out.
  - OFFICER: That breaks the order. The tanker contracts are theirs.
  - BILLIE: Then count what's in the tanks.
- P3 — Large. Ashfang moves in and clears the drones and debris from the skiffs' escape lane.
  - BILLIE: Send them our heading.

*Fixes the broken mapping (lines pointed at panels 4 and 5). FP's fuel cost lands in one line, "Then count what's in the tanks.": Ashfang is still without fuel since I4, and Billie makes no speech about conscience.* (7 balloons)

### P17
- P1 — Bay Two. The search crew comes up from the south stair; Arun among them, helping an injured worker. His wife sees him.
  - CIVILIAN: Arun!
- P2 — Tess and technicians wrench the manual crown-release linkage open, Tess bracing with her good arm. *(silent)*
- P3 — Small. Scythe's shield throws the escaping plume away from the terraces; the lattice glows hot. *(silent)*
- P4 — Large. Pressure falls; bowed doors open and smoke reverses. Tess moves Arun and his wife aboard together without stopping the line.
  - TESS: Aboard, both of you. Keep moving.

*Was silent. FP's two lines give the Arun payoff. Tess is added to the cast because she is in three panels.* (2 balloons)

- `charactersInline` → Tessa Banks, Civilian

### P18
- P1 — Scythe command. Fractures spread across the dorsal shield lattice display; an engineer calls it.
  - ENGINEER: About a minute before the dorsal lattice fails.
- P2 — Small. Abby checks the three skiffs still inside the mouth.
  - ABBY: Skiffs?
  - ENGINEER: Three still in.
- P3 — Large. Scythe holds over the outlet; crew fight the overheating systems. The engineer looks at Abby.
  - ABBY: Then we stay for three.
  - ENGINEER: I have family aboard.
  - ABBY: So do I.

*Fixes the broken mapping. Kept "Then we stay for three." FP's engineer gets one line and Abby's plain answer names the crew as her family.* (6 balloons)

### P19 — dialogue unchanged
- P1 — Dock mouth. Gravefire, its buckled port radiator still visible, tows two late skiffs out through the smoke. *(silent)*
- P2 — Small. The damaged third skiff is still caught on a bent bay guide. *(silent)*
- P3 — Large. Thunderbreak's shield coverage takes in the leading skiffs; Scythe still burns over the vent. *(silent)*

*Silent by design; unchanged apart from clean-mode actions and Gravefire's radiator (CAN §D).* (0 balloons)

### P20
- P1 — Thunderbreak's bridge. Deka in the command chair, Venn at the coordination station, Tactical. On the display the damaged skiff comes out under risk; Scythe burns outside the shield overlap.
  - TACTICAL: We can reach Scythe or that skiff. Not both.
  - DEKA: Those are the limits, Commodore.
- P2 — Small. Venn looks at Scythe's mark for one beat.
  - VENN: Cover the skiff.
  - DEKA: Helm, bring us around. Shields to the skiff.
- P3 — Large. Thunderbreak's shield arc swings over the skiff and leaves Scythe outside, glowing. Inset: Abby on Scythe's command watches the arc go past and says nothing.
  - TACTICAL: Scythe's losing her lattice.

*Fixes the broken mapping and the missing-Venn defect. Venn arc per §V2: Venn sets the objective, Deka gives the helm and shield order. "Abby knows what we're covering." (it explained) is replaced by Abby's silent inset.* (5 balloons)

- `charactersInline` → Tactical, Commodore Ella Venn, Lieutenant Erin Deka, Abby Saville
- `directionInline` → Tactical presents mutually exclusive shield arcs: a narrow extension toward Scythe, or a full cover arc over the final damaged civilian skiff. Venn knows Abby's purpose and names the passengers as the objective; Deka gives the helm and shield order, leaving Scythe exposed. Show one physical shield movement, not a long debate.

### P21 — dialogue unchanged
- P1 — Forge canyon. Broken Oath turns too slowly across the shifting plume. *(silent)*
- P2 — Small. The heat tears the broadcast rig and external cameras away. *(silent)*
- P3 — Large. The scorched ship begins to retreat while civilian skiffs continue past. *(silent)*

*Silent by design; unchanged apart from clean-mode actions.* (0 balloons)

### P22 — dialogue unchanged
- P1 — Broken Oath command. Dead broadcast monitors; scorched equipment sparks. *(silent)*
- P2 — Pike watches the last skiff pass the position his ship blocked.
  - OFFICER: Cameras are gone. Drives still answer.
- P3 — Broken Oath withdraws.
  - PIKE: Out of the mouth. Now.

*Dialogue unchanged; no comedy after Shatterforge. Clean-mode actions only.* (2 balloons)

### P23
- P1 — Scythe command, final seconds. Abby sends the Fear-mask authorization; Venn answers on a feed from Thunderbreak's coordination station.
  - ABBY: Venn. You have the Fear-mask lock record.
  - VENN: Intact. I'll keep the original with Thunderbreak.
- P2 — The last skiff crosses under Thunderbreak's coverage beside Gravefire. Abby's voice over the comm.
  - ABBY: Tess. Last skiff?
- P3 — Small. Tess on Gravefire's bridge, bandaged forearm on the console.
  - TESS: Across. We've got them. Your drives?
  - ABBY: Enough.
  - TESS: I can come back through the mouth.
- P4 — Large. Abby at her console as the lattice fails around her; the transmission breaks up.
  - ABBY: You've got passengers. Dock them.

*Fixes the reading-order defect (lines were keyed to panels out of order). Venn keeps the lock record (§V2, evidence custody). Tess's question is trimmed to "Your drives?" and Abby still answers "Enough."* (7 balloons)

### P24 — dialogue unchanged
- P1 — Forge canyon. The tether tears free as Scythe's shield collapses. *(silent)*
- P2 — Small. Scythe pivots toward the narrow outer-Rift vector; one auxiliary drive flickers. *(silent)*
- P3 — Large. White furnace bloom swallows the ship; its transponder goes dark. No explosion, no escape shown. *(silent)*

*Silent by design; unchanged apart from clean-mode actions.* (0 balloons)

### P25 — dialogue unchanged
- P1 — Tal Corvus orbit at dusk. Civilian skiffs reach shelter under Fleet shields. *(silent)*
- P2 — Small. Two Shard escorts break from the Triarch formation toward the smoky outer-Rift vector. *(silent)*
- P3 — Large. Broken Oath limps off, scorched; Ashfang holds position outside the evacuation mouth. *(silent)*

*Silent by design; unchanged apart from clean-mode actions.* (0 balloons)

### P26 — dialogue unchanged
- P1 — Gravefire's bridge. Helm watches the blank Scythe sector; Tess, bandaged forearm, behind him.
  - HELM: We could still sweep the outer vector.
- P2 — Tess looks at the sector. Through the viewport the damaged skiff rides alongside, faces at its windows. *(silent)*
- P3 — Gravefire turns toward the receiving dock.
  - TESS: After the civilians are docked.

*Dialogue unchanged; Tess's choice is carried by the silent middle panel. Clean-mode actions only.* (2 balloons)

### P27
- P1 — Thunderbreak's bridge. Deka in the command chair, Venn at the coordination station, Tactical. The last skiff passes beneath the shield arc.
  - TACTICAL: Last skiff safe. Nothing from Scythe.
  - DEKA: Hold the arc until it's docked.
- P2 — Scythe's return position on the display is empty. Tess on the comm from Gravefire's bridge, left forearm bandaged.
  - TESS: You had a choice.
  - VENN: Yes.
- P3 — Venn marks Scythe unaccounted for and attaches Abby's record to the incident file. Tess's image stays on the comm.
  - VENN: Unaccounted for. Abby's record goes with the incident.
  - TESS: Keep the vector open.
  - VENN: It stays open.

*FP's Tess–Venn confrontation (Scene 10) compressed to "You had a choice." / "Yes." with no apology and no defense, in Venn's restraint register. Venn keeps the record and the open sector (§V2). Deka holds the ship.* (7 balloons)

- `charactersInline` → Tactical, Commodore Ella Venn, Lieutenant Erin Deka, Tessa Banks

### P28 — dialogue unchanged
- P1 — Auric governor chamber, night. Sera opens the east concourse and keeps arriving Shatterforge families together.
  - SERA: East concourse is open. Families stay together.
- P2 — Halev and Naomi help survivors in from the docks.
  - HALEV: Is the authorization certain?
- P3 — Jex, still wounded, joins Abby's signed control log to his own account tree on his slate. Naomi watches the arrivals.
  - JEX: Abby's copy carries the Fear-mask code. My books trace the relays.
  - NAOMI: Keep the docks moving while you send it.
- P4 — The combined evidence goes to independent route offices while shelter intake continues.
  - JEX: Every independent route office gets both records. Mine included.

*Dialogue unchanged; it already works ("Mine included."). Clean-mode actions only.* (5 balloons)

### P29 — dialogue unchanged
- P1 — Arena Vault, night. The Raid Mask sees the public evidence and the two lost captains on a report.
  - EMISSARY: Abby's records are out. Two captains broke formation.
- P2 — The emissary warns that convoys and civilians are already committed to Auric Gate.
  - RAID MASK: They can only leave while the Gate is open.
- P3 — Small. Raid gives the order.
  - EMISSARY: Civilian ships are already in the approach.
  - RAID MASK: Close it before more follow.
- P4 — Large. Separate remote inset on Ashfang: Billie receives the order and doesn't acknowledge it. *(silent)*

*Dialogue unchanged; clean-mode actions only.* (4 balloons)

### P30 — dialogue unchanged
- P1 — Night at Shatterforge. Families settle into shelters while crews mend burned galleries. *(silent)*
- P2 — Small. A scarred industrial city still working. *(silent)*
- P3 — Large. Deep in the outer-Rift haze, one unidentified engine flicker appears, then disappears. *(silent)*

*Silent by design; unchanged apart from clean-mode actions.* (0 balloons)
