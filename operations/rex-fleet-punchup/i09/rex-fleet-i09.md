# Rex Fleet Issue 9: punch-up proposal (OPS-0060, WR)

**Status: proposal for publisher approval (Option B). Nothing is compiled.** Base: origin/main `a0bc606f`. Machine-readable version: `rex-fleet-i09.json`.

1. **Pages.** Dialogue changes on 14 of 17 story pages. P02, P09 and P11 are unchanged because they already work. All 17 pages move to clean panel mode, with drawable actions and every line assigned to a panel. Most pages carry 5–8 balloons. The exceptions are kept as designed: P02 (3, the stabbing) and P09 and P17 (4 each).
2. **Three best improvements.**
   - P01: the caregiver says "When the medicine stopped coming, I split every dose until it wasn't medicine anymore." / "I don't want to do that with food."
   - P13: the caregiver says "Somebody paid to make that crowd angry." and Naomi answers "They didn't have to pay much." That keeps the protected fact (paid provocation plus real anger) without explaining it.
   - P08: Naomi asks "Has she answered?" Jex: "No." Later Naomi: "I wasn't telling you to stop." Tali stays unresolved.
3. **Plan items applied.**
   - Venn arc (CAN §V2). Venn's lines on P04, P07 and P12 are unchanged. Deka is in the chair and gives Thunderbreak's own orders: "Shuttles launching. Medics only." and "Shuttle, divert west."
   - Defects. P14 now reads in order. Following CAN §A3, it ends on "Separate slate." as the slate goes into his coat.
   - Continuity. Jex's stab wound shows on every page from P02. No FP quips while he bleeds or while the market burns.
4. **You decide.** Nothing new. One staging note: on P01 the caregiver now climbs to the balcony, so the exchange with Jex is face to face rather than shouted up from the floor.
5. **Verified.** I applied this JSON to a scratch copy outside the repo and ran the real assembler.
   - All 22 units assemble.
   - Every story-page dialogue line starts with "Panel N —" and matches the proposal verbatim.
   - Cover, opening, end matter and teaser are byte-identical.
   - `validate_rex_fleet.py` and `test_prompt_assembly.cjs` pass; the P08 Tali check and the P04 Sera check still hold.

**Cover/editorial/cast/teaser: protected-fact corrections only (in `editorialCorrections`).**
- `RF_I09_CAST` adds Lieutenant Erin Deka under FLEET, after Venn: the count goes from 6 to 7.
- The other four units need nothing. The end matter's "Venn finds a slower route that can keep aid moving" is still true.

**For COS.** As in I8, Deka has no Keeper reference yet. In I9 she appears on three Thunderbreak pages: P04, P07 and P12.

## Pages

### P01
- P1 — Wide: a working Veil Market at night. Shard traders repair scales and move crates under worklights; a long ration queue ends at closed bonded-reserve shutters. *(silent)*
- P2 — Upper balcony. The caregiver has climbed up with an empty ration container; Jex holds a stack of contracts; Naomi beside him looks down at the queue.
  - CAREGIVER: I'm not asking you to feed the station. Four days. For my patients.
  - JEX: It belongs to people who paid me to keep it.
  - NAOMI: The people downstairs can see it, Jex.
- P3 — Small. Jex looks at the empty container in the caregiver's hands, then down at a prepaid buyer waiting at the bonded doors.
  - CAREGIVER: When the medicine stopped coming, I split every dose until it wasn't medicine anymore.
  - CAREGIVER: I don't want to do that with food.
- P4 — Large. Jex turns toward the broker vault with two market guards. Behind him, a figure in ordinary market clothes joins the balcony traffic.
  - JEX: Let me see what I owe.

*FP's caregiver gives the page its signature ("split every dose until it wasn't medicine anymore"). Jex answers by pricing it, which is his evasion, while the assassin closes in behind him. The caregiver now climbs to the balcony so the exchange is face to face.* (6 balloons)

### P02 — dialogue unchanged
- P1 — The assassin closes behind Jex in the balcony crowd and draws a short concealed knife. Naomi, a step away, sees it.
  - NAOMI: Knife!
- P2 — Naomi pins the attacking arm against the rail, but the blade still cuts Jex's side; manifests scatter as he slides down the wall. *(silent)*
- P3 — Small. Market guards chase the attacker into the crowd below and lose him. Naomi presses a folded cloth to Jex's wound. *(silent)*
- P4 — Large. Jex, pale, points under the rail at a dropped payment chit; Naomi keeps one hand on the wound.
  - JEX: By the rail. His payment chit.
  - NAOMI: I see it. Keep pressure here.

*Dialogue unchanged; it is an ugly, brief assault and needs no more. FP's quips while he bleeds are dropped (no quips in mortal danger).* (3 balloons)

### P03
- P1 — Broker vault. Halev and Naomi get Jex through the door, where a local medic treats his side. Through the doorway, guards chasing the attacker push into the ration queue.
  - HALEV: The queue thinks your guards went for them.
  - JEX: My guards went for him.
- P2 — Ration hall. A separate adult agitator shoves into the crowd and hurls a hot flare toward the stalls; it lands in oil-soaked packing and flame climbs a canopy.
  - AGITATOR: They're feeding the buyers first!
- P3 — Small. The caregiver pulls a stallholder out of the fire's path. A payment voucher falls from the agitator's satchel; she pockets it.
  - CAREGIVER: Fire in the south row! Clear the aisle!
- P4 — Large. Back in the vault, Halev sees the first smoke pushing under the door. Naomi has the chit in one hand and blood on the other; she gets Jex's arm over her shoulder.
  - NAOMI: Up. We're moving him.

*Jex's reply is cut to four words of deadpan. The agitator gets one paid line that rides on real anger. Naomi's "We're not safe in here" (it explained the smoke) becomes an order.* (5 balloons)

- `charactersInline` → Jex Marrin, Captain Naomi Sol, Governor Chris Halev, Shard Caregiver, Agitator

### P04
- P1 — Thunderbreak's bridge. Deka in the command chair, Venn at the coordination station. On the live feed the market burns and local crews carry wounded through smoke.
  - OFFICER: People are coming out burned. Market crews can't carry them all.
- P2 — Split: Sera on the Auric civic link, among residents preparing the only receiving space.
  - SERA: Auric will take the wounded. Bring medics to the exits.
- P3 — Small. An officer draws an armed escort route across the market approaches. Venn turns to Sera's image before it is sent.
  - VENN: Armed escort?
  - SERA: Medical aid is the request. No Fleet weapons in the market.
- P4 — Large. Venn wipes the armed route off the display. Deka gives the launch order; medical shuttles drop from Thunderbreak's bay while the frigates hold position outside.
  - VENN: Launch the medical crews. Keep the frigates outside.
  - DEKA: Shuttles launching. Medics only.

*Venn's lines unchanged (§V2, direction only); accepting Sera's boundary is political, not ship handling. Deka gets one line launching her own ship's shuttles.* (6 balloons)

- `charactersInline` → Commodore Ella Venn, Councilor Sera Dain, Officer, Lieutenant Erin Deka

### P05
- P1 — Lower reserve hall. Naomi half-carries Jex in, pale under a fresh dressing. Smoke drifts in; Halev and the caregiver struggle to keep people back from the closed food shutters.
  - HALEV: If those doors burn, the food burns with them.
- P2 — A local clerk blocks the shutter control. Beside him the caregiver holds up the empty ration container from the balcony, saying nothing.
  - CLERK: Those are bonded stores. The buyers can claim everything you own.
- P3 — Small. Jex presses his own bonded seal into the shutter control.
  - JEX: Open them. No levy.
  - CLERK: You'll still owe them for every crate.
  - JEX: They know where to find me.
- P4 — Large. The shutters rise on real food; the pressure at the doors eases. The caregiver turns the crowd into a chain passing crates toward the wounded.
  - CAREGIVER: Hand to hand! Wounded first!

*The caregiver's explaining line is replaced by the container she holds up. Jex's "They know where to find me." (from FP) is his cost in four words. The last line goes to the caregiver, whose leadership the direction asks for.* (6 balloons)

### P06
- P1 — Arena Vault, Trade position. The Trade Mask watches reports of the private bonded reserves opening; the other masks' seats are distinct and empty.
  - TRADE MASK: Close the reserve doors.
  - EMISSARY: We can't. They're bonded to Marrin. His seal opened them.
- P2 — Small. The Trade Mask turns from the report to a map of the market's streets.
  - TRADE MASK: Then the doors are his. The streets are ours.
  - EMISSARY: Our own crews are in that line.
- P3 — Large. Triarch security moves rigid barriers across the east freight crossing, cutting deliveries and access toward the medical perimeter.
  - TRADE MASK: Close the east crossing. If anyone asks, it was my order.

*Trade now acts through what it controls ("The doors are his. The streets are ours."), and FP's emissary gets a human objection. Trade owning the order is menace without a threat.* (5 balloons)

### P07
- P1 — A Fleet medical shuttle sets down outside the market boundary; medics unload stretchers and kits. Armed Fleet ships stay well back. *(silent)*
- P2 — East freight crossing: Triarch personnel behind new hard barriers. Wounded locals are visible beyond them; a medic tries a stretcher at the gap and can't fit it through.
  - MEDIC: They've shut the east crossing. Our stretchers won't fit past the barrier.
- P3 — Small. Thunderbreak's bridge: Deka in the chair; Venn at the coordination station studies the blocked route against the market's older service structure.
  - OFFICER: We can put a frigate over the crossing.
  - VENN: Not over those people. Find me a market entrance the locals can open.
- P4 — Large. The shuttle crew relocates toward the west side on foot, carrying what they can. Over the link, the medic looks back at the barrier.
  - MEDIC: People are hurt in there.
  - VENN: I know.
  - MEDIC: Moving west on foot.

*Venn's lines unchanged (§V2). FP's "People are hurt in there." / "I know." adds her restraint without a speech. Deka is present in the bridge panel.* (6 balloons)

- `charactersInline` → Commodore Ella Venn, Officer, Medic, Lieutenant Erin Deka

### P08
- P1 — Narrow back service corridor. Naomi supports the bandaged Jex while comparing the attacker's payment chit with reserve purchases on his trade slate.
  - NAOMI: Two loads were paid to turn back. The rest really were late.
- P2 — Jex taps an entry on the trade slate; Naomi shakes her head.
  - JEX: The knife came out of the same account.
  - NAOMI: That's a payment. Not a name.
- P3 — On Jex's separate personal slate the only readable text is TALI ROUTE TOKEN — NO RETURN. Naomi sees it and does not touch it.
  - NAOMI: Has she answered?
  - JEX: No.
- P4 — Jex closes the personal slate, not the trade slate, and makes himself keep walking.
  - NAOMI: You've checked twice since we left the vault.
  - JEX: I know.
  - NAOMI: I wasn't telling you to stop.

*FP's Tali exchange ("I wasn't telling you to stop.") gives Naomi tenderness without a joke, and Tali stays unresolved. The evidence lines are trimmed to "That's a payment. Not a name."* (8 balloons)

### P09 — dialogue unchanged
- P1 — Central hall. Jex and Naomi come back in: food moves steadily out of the reserves, but the lane is jammed with people and crates while fire spreads along the next vendor row. *(silent)*
- P2 — The caregiver and a stallholder drag a hose toward the sealed west freight door; Jex's bonded lock stops them.
  - CAREGIVER: We can't get the hose through the food line.
  - NAOMI: That west door is yours.
- P3 — Small. Jex takes his key-seal from inside his jacket and presses it into the caregiver's hand. The passage opens onto an older, clear service route.
  - JEX: It won't be locked tonight. Take the seal.
- P4 — Large. Workers split the movement: wounded toward the west passage, food away from the fire, hose crews into the burning row. The caregiver keeps the seal.
  - CAREGIVER: The wounded first. Hoses behind me.

*Dialogue unchanged; it already works ("It won't be locked tonight."). Clean-mode actions only.* (4 balloons)

### P10
- P1 — Split page. Halev on a portable civic link in the smoky market; on the other side, Sera in Auric's crowded east concourse, a resident asleep beside her belongings on the floor.
  - HALEV: We've got burn victims coming. The east concourse is already full.
- P2 — Sera walks among the residents as stretchers come in. A tired adult resident steps in front of her elderly husband's bed.
  - RESIDENT: He can't make it up another flight of stairs.
  - SERA: He stays. What does he need?
  - RESIDENT: A chair with arms. And the same nurse. New hands frighten him.
- P3 — Small. Sera points the treatment cots along the open central aisle instead of moving anyone; Halev watches on the link.
  - SERA: Beds down the aisle. Find him a chair.
  - HALEV: We'll be eating into tomorrow's stores.
- P4 — Large. The first wounded person is set down beside, not in place of, the people already sheltering there.
  - SERA: I'll explain breakfast to them. Bring the wounded.

*Kept the model line "I'll explain breakfast to them." FP's resident adds a concrete need ("A chair with arms. And the same nurse."). Sera's care is an arrangement, and nobody lectures about policy.* (7 balloons)

### P11 — dialogue unchanged
- P1 — A vendor-row canopy collapses toward the west freight passage. Naomi drags an adult vendor out from under the falling frame while the caregiver keeps civilians moving through Jex's open door. *(silent)*
- P2 — The hose crew stops at a bonded storeroom packed with Jex's remaining goods; the fire is on the far side.
  - NAOMI: The hose can't reach the fire from this side.
  - CAREGIVER: The storeroom would give us a straight run.
- P3 — Small. Jex, braced against a support and unable to carry a hose, looks at the stock that would repay his buyers, then breaks the store seal.
  - JEX: Cut through it.
  - NAOMI: That's what's left of your bonded stock.
  - JEX: There are people on the other side.
- P4 — Large. Workers drag hoses through the opened room; fire and water destroy the packed stock. The west rescue lane stays open. *(silent)*

*Dialogue unchanged; "There are people on the other side." is plain and right. FP's "appropriate day for debts" is a quip during a fire and is not used.* (5 balloons)

### P12
- P1 — Thunderbreak's tactical display: the east crossing still sealed; a ground camera shows civilians and hose crews using Jex's reopened west passage. Deka in the chair, Venn at the coordination station. *(silent)*
- P2 — An officer holds an armed frigate ready over the narrow, crowded east lane.
  - OFFICER: The frigate can clear that crossing in one pass.
  - VENN: There's a crowd beneath it. Land the medics west.
- P3 — Deka sends the shuttle around to a small west landing. Medics unload what they can carry and meet local workers coming through the opened route.
  - DEKA: Shuttle, divert west.
  - MEDIC: We can carry the kits through Marrin's passage.
- P4 — Venn watches the first injured civilian reach a stretcher. On the display the frigate has not moved.
  - VENN: Take the time you need. Leave the frigate out of it.

*Venn's lines unchanged (§V2). Deka gives the shuttle's helm order. Panel 1 is now silent so the reopened passage reads first.* (5 balloons)

- `charactersInline` → Commodore Ella Venn, Officer, Medic, Lieutenant Erin Deka

### P13
- P1 — Pre-dawn, a scorched but standing broker counter. Naomi sets down the assassin's chit; the caregiver puts the agitator's voucher beside it.
  - CAREGIVER: The man who threw the flare dropped this.
- P2 — Naomi compares route logs; Jex checks the two seals.
  - NAOMI: Three cargoes were late. Two were paid to turn back.
- P3 — Jex lays the purchase entries over the two chits; the lines converge on one account tree with no name at the top.
  - JEX: Knife, flare, cargo. Same account tree.
  - NAOMI: We can prove the payments. Not who gave the orders.
- P4 — All three look through the ruined hall at people still queuing for what's left of the food.
  - CAREGIVER: Somebody paid to make that crowd angry.
  - NAOMI: They didn't have to pay much.

*Jex's line compressed to procedural rhythm. FP's insight ("They found a crowd with good reasons already") goes to Naomi as "They didn't have to pay much." That keeps the protected fact (paid provocation plus real anger) and implies it.* (6 balloons)

### P14
- P1 — Broker counter. Naomi prepares copies of the proof packet; the chits and Jex's authenticated trade entries lie beside her.
  - NAOMI: These expose your contracts too.
  - JEX: Leave them in.
- P2 — Jex leaves his own reserve contracts in the packet. The caregiver looks at them.
  - CAREGIVER: People will see who got food first.
  - JEX: They should. I kept those shutters closed.
- P3 — Small. Naomi glances at the personal slate. Jex slides it inside his coat, away from the evidence.
  - NAOMI: And Tali's routes?
  - JEX: Separate slate.
- P4 — Large. The caregiver carries a witness copy toward the west passage while Naomi sends identical packets to Auric and the independent market receivers.
  - NAOMI: Same copy to Auric and every market receiver.
  - CAREGIVER: I'll walk one through the west passage.

*Fixes the reading-order defect. CAN's A3 example applied: "Separate slate." and the slate goes into his coat; the explanation about addresses and business is cut.* (8 balloons)

### P15
- P1 — Dawn-gray light in the damaged reserve hall. Workers pass the last crates to families; burned pallets and opened shelves show the price. *(silent)*
- P2 — An adult prepaid buyer pushes an empty cargo trolley up to Jex.
  - BUYER: You opened stores I'd already paid for.
  - JEX: I'll return the deposit.
  - BUYER: A deposit isn't food.
- P3 — Jex tries to stand straight; the side wound catches him. Naomi says nothing for him. The caregiver carries the last crate past them.
  - BUYER: My crews are waiting at my dock. You tell them.
  - JEX: I'll come to your dock.
- P4 — The buyer turns back toward the unfinished ration queue. Jex stays where he is, among people he can no longer keep separate from his accounts. *(silent)*

*Six speeches in one panel became five short balloons over two panels, with a silent close. "I knew what it would cost them" is cut: the final panel shows it.* (5 balloons)

### P16
- P1 — Arena Vault, Fear position. The emissary reports; copies of the broker ledger are already circulating.
  - EMISSARY: The copies reached Auric and the market receivers.
- P2 — Small. The Fear Mask studies the exposed financial chain.
  - FEAR MASK: Take the original seal plates.
  - EMISSARY: The copies will still exist.
  - FEAR MASK: Copies can be argued with.
- P3 — Large. An enforcement party moves toward the damaged market's broker vault. The emissary hesitates at the door.
  - EMISSARY: If we take the seals, they'll say we have something to hide.
  - FEAR MASK: They already say it. An argument buys time.

*"Then they can argue over which records are authentic" became "Copies can be argued with." FP's emissary objection and "An argument buys time" give Fear a motive without a speech.* (6 balloons)

### P17
- P1 — West freight passage at dawn, smoke-stained and wet. A burned adult stallholder hesitates at the open bonded door; the caregiver holds Jex's worn key-seal. *(silent)*
- P2 — The caregiver supports the stallholder through the passage, following an ordinary chalk arrow toward the west landing.
  - CAREGIVER: The clinic's through here. Put your weight on me.
- P3 — Small. At the exit, Fleet medics take the wounded man from Shard civilians. Food carriers pass the other way with the last few crates.
  - MEDIC: Family?
  - CAREGIVER: No. I found him in the smoke. His wife's across the market.
  - MEDIC: We'll send word.
- P4 — Large. Jex, bandaged and held up by Naomi, watches the caregiver pass his seal to another worker so the route stays open after he leaves. His other hand rests on the slate inside his coat. Smoke still rises beyond them. *(silent)*

*FP's "Are you family?" / "No. I found him in the smoke." makes the last rescue personal. The closing image keeps Tali present (his hand on the slate) without a word.* (4 balloons)
