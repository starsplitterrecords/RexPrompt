# Rex Fleet Issue 11: punch-up proposal (OPS-0060, WR)

**Status: proposal for publisher approval (Option B). Nothing is compiled.** Base: origin/main `a0bc606f`. Machine-readable version: `rex-fleet-i11.json`.

1. **Pages.** Dialogue changes on 11 of 22 story pages: P02, P03, P06, P08, P10, P11, P13, P14, P17, P18 and P19. The other 11 are unchanged. P04, P09, P15 and P16 already work; P01, P05, P07, P12 and P20–P22 are silent on purpose. All 22 pages move to clean panel mode, with drawable actions and every line assigned to a panel. Talk pages carry 6–9 balloons. Battle pages stay lean: P08 (4), P10 (2), P11 (5), P14 (5) and P18 (4), plus P09 (5) and P15 (3), which are unchanged.
2. **Three best improvements.**
   - P17: Deka asks "Find an error?", the young officer answers "No, ma'am. I was hoping to.", and Deka says "So was I."
   - P14: Abby says "Gravefire, tell Tess I owe her a radiator." and Tess answers "Abby?"
   - P18: Pike says "You came here with us." and Billie answers "Yes. That's why I'm close enough."
3. **Venn arc and protected facts.**
   - Deka gives every Thunderbreak ship order (P02, P08, P13, P17). Venn asks, sets task-group objectives and backs the record.
   - P19 gives Venn her one new line, "Then name them in order. I'll sign it.", and cuts Dominion's reason to "Because my captains were watching."
   - The P17 stand-down is now Thunderbreak's only, in the order Verge, Thunderbreak, Saville bloc. The old "other Fleet ships take the same risk" is removed.
   - Kept unchanged: 23 civilians, Skiff Four's aft jet, Billie's refusal, Pike's mast, and the armed impasse.
4. **You decide.**
   - (a) P14 turns the silent splash's two insets into the Abby–Tess reunion over comm (5 balloons). Abby is heard, not seen, and the ship is identified first. Keep it, or leave P14 silent?
   - (b) P10 adds a two-line inset to a silent page: "The skiff was in the frame." / "We missed it." Keep it or cut it?
   - (c) The cast page (below): add Deka?
5. **Verified.** I applied this JSON to a scratch copy outside the repo and ran the real assembler (`tools/assemble_recipes.cjs`).
   - All 27 units assemble.
   - On all 22 story pages, every dialogue line (90) starts with "Panel N —" and appears verbatim in its proposed panel.
   - The five non-story units are byte-identical to the current recipes.
   - `tools/validate_rex_fleet.py` passes and `node tools/test_prompt_assembly.cjs` passes, both on the scratch copy, with and without the cast proposal applied.

**Defects fixed in this pass.**
- P02 and P03: the authored "Panel 4" notes pointed at panels that don't exist on three-panel pages. Every line is now mapped.
- P16: Billie no longer calculates "silently" while speaking. She runs the attack line on her plot as she talks.
- P17: Naomi speaks but was missing from the cast. She is added, with her handle, so the generator gets her reference.
- Deka is added to the cast on P02, P08, P13 and P17, Venn on P19, Pike on P10, and Tess on P14.

**One departure from the plan.** The plan lists P02 as a direction-only page. Its last panel contains a ship order ("rotates shields outward"), so I gave Deka FP Scene 1's beat and kept Venn's two lines verbatim. If you want P02 direction-only, drop the three Deka lines and Tactical's "That gives them a cleaner approach."

## For the publisher: non-story unit (separate decision, not applied with the pages)

**(c) RF_I11_CAST: add Lieutenant Erin Deka** (plan B4.1). FLEET becomes Commodore Ella Venn; Lieutenant Erin Deka; Jia Morgan. The headshot count goes from 8 to 9 in the summary and panel plan, and a "Lieutenant Erin Deka" DISPLAY label goes after Venn's. The exact field values are in `nonStoryProposals` in the JSON. They assemble, and the validator passes with them applied.

## For COS, outside WR page work
- **P04 (plan E4, Officer missing from the cast) is not fixed.** The speaker is a Shard officer on Ashfang, and the only "Officer" on the shelf (`@starsplit.officer`) is a Fleet officer. Adding it would dress him in Fleet navy. The same applies to the generic Officer (P03, P10), Shard captain (P15) and Young Officer (P17). They follow P09's existing convention: a generic speaker with no reference image.
- The ENDMATTER still says Venn "keeps a lane open". CAN B4.1 judges that still true, so it is unchanged.

## Pages

### P01 — silent, unchanged
- P1 — Wide dawn approach to Auric Gate: pylons, commuter skiffs and cargo haulers already moving through the lane, with incoming Shard warships appearing beyond the pylons. *(silent)*
- P2 — Small inset: Skiff Four, a worn tan-and-green transport with a patched port-side cargo fairing and two aft steering jets. Its adult pilot checks traffic through the canopy. *(silent)*
- P3 — Large. The space between the incoming warships and the commuter traffic narrows. The Gate stays open and the traffic keeps moving. *(silent)*

*Unchanged; silent on purpose. Actions now say who is in frame (Skiff Four and its pilot) and keep the skiff's identifying damage points visible from the first page.* (0 balloons)

### P02
- P1 — Thunderbreak command. The threat board fills with incoming Shard signatures. Deka sits in the command chair; Tactical works the console beside her; Venn stands at the task-group coordination station to one side, eyes on the civilian feed.
  - TACTICAL: Shard massing. Broken Oath. Ashfang. Triarch hulls behind them.
- P2 — Small. Venn, still watching the civilian feed, asks without looking up. Tactical answers from the console.
  - VENN: Civilian count?
  - TACTICAL: Twenty-three in the approach.
- P3 — Large. Tactical's overlay threads twenty-three civilian hulls through the approach. Deka looks to Venn, then turns to the helm; outside, Thunderbreak's shields swing outward around the lane instead of across it.
  - DEKA: Close the lane now and we strand them between the markers.
  - VENN: Keep them moving.
  - DEKA: Helm, screen around the traffic. Shields outward.
  - TACTICAL: That gives them a cleaner approach.
  - DEKA: It does.

*Venn keeps her two lines (task-group call). Deka now speaks for the ship, from FP Scene 1: she names the cost of closing and gives the shield order, and "It does." accepts the weaker formation without a speech. Fixes the authored Panel 2/3/4 notes on a three-panel page.* (8 balloons)

- `charactersInline` → Tactical, Commodore Ella Venn, Lieutenant Erin Deka
- `directionInline` → Thunderbreak's threat board fills with incoming Shard signatures. Deka commands the ship from the chair; Venn works the task-group coordination station. Venn asks for the civilian count before any battle order and keeps the lane open; Deka turns that into ship orders, rotating Thunderbreak's shields outward around the traffic rather than closing it.

### P03
- P1 — Broken Oath's bridge, patched after Shatterforge: scorch-stained panels, replacement banners, camera drones hastily remounted outside the viewport. Pike in the command seat; his officer at the comms board.
  - PIKE: Open every channel.
  - OFFICER: Even civilian?
  - PIKE: Especially civilian.
- P2 — Small. On Pike's monitor, a drone frames Auric Gate and Thunderbreak together. Pike adjusts the frame with two fingers; the officer looks at the civilian lane between them.
  - PIKE: Get the Gate and that cruiser in one frame.
  - OFFICER: If they don't move, we're firing across the lane.
- P3 — Large. Broken Oath surges toward the approach, its camera drones fanned out ahead of it, broadcasting before any shot is fired.
  - PIKE: They'll move.

*Cut "If we're taking the Gate, I want witnesses" (explains the motive). FP's "They'll move." lands the same motive and sets up P07 and P10. Fixes the authored Panel 2/3/4 notes on a three-panel page.* (6 balloons)

- `pageLayout.visualPriority` → Focus visual weight on panel 3: Broken Oath surges toward the approach with its camera drones fanned out ahead, broadcasting before any shot is fired. Smaller beats remain fully readable.

### P04 — dialogue unchanged
- P1 — Ashfang's command deck. On the targeting board, the returns from Pike's shared feed overlap Fleet hulls and civilian craft. Billie stands at the board; her officer beside her.
  - BILLIE: Crown hulls only.
  - OFFICER: Pike's painting the whole lane.
- P2 — Small. Billie strips the civilian reticles off the board one by one, Skiff Four's among them, and leaves the Fleet warships marked. Her officer watches.
  - BILLIE: Clear every civilian mark.
  - OFFICER: Our gunners say we're giving Fleet safe passage.
  - BILLIE: Fleet can defend itself. That skiff can't.
- P3 — Large. The Triarch's order arrives on the officer's console. Billie's crew turn to watch her; she keeps her hand off the relay to the guns.
  - OFFICER: Triarch says burn the Gate.
  - BILLIE: Then don't relay that order to my guns.

*Unchanged dialogue; it already works ("Fleet can defend itself. That skiff can't."). Mapping only. The officer is a generic Shard officer; the only Officer on the shelf is Fleet, so he stays off the cast list.* (7 balloons)

### P05 — silent, unchanged
- P1 — Fleet ships hold positions around, not across, Auric Gate's civilian road. *(silent)*
- P2 — Small. Skiff Four, patched port fairing visible, enters a gap in the screen that can't be closed without trapping its convoy. *(silent)*
- P3 — Large. Shard fire probes that same gap; the Fleet ships take hits rather than close it. *(silent)*

*Unchanged; silent on purpose.* (0 balloons)

### P06
- P1 — Intercut. Halev at Auric's Gate control, traffic queued across his screens; Naomi strapped into Sunlash's cockpit, on his comm tile.
  - HALEV: Every captain's report starts with how many ships they can destroy.
  - NAOMI: Ask how many freighters get through after.
  - HALEV: They'll say that's not a tactical number.
  - NAOMI: It's the one your voters eat.
- P2 — Naomi flicks her route display across to Halev's screen: every alternate route dark or choked, only the Gate lane lit.
  - HALEV: If the Gate closes, where do these convoys go?
  - NAOMI: No other route takes this volume. Not today.
- P3 — Outside, the Verge escorts hold with their convoys. Through her canopy Naomi watches a Shard raider slide past within range, and lets it go.
  - HALEV: Then stay with them. Don't chase the fight.

*Adds FP Scene 3's opening exchange; Naomi's "It's the one your voters eat" is the issue's one witty line, aimed at institutions. Her silent panel shows the cost of staying, so nobody has to say it.* (7 balloons)

### P07 — silent, unchanged
- P1 — Small. Broken Oath charges across the approach, camera drones tracking its run. *(silent)*
- P2 — Large. Its turn squeezes the civilian lane; Sunlash and Fleet escorts swerve to avoid crossing traffic. *(silent)*
- P3 — Skiff Four is shoved past its lane marker into Gravefire's sector. *(silent)*

*Unchanged; silent on purpose.* (0 balloons)

### P08
- P1 — Thunderbreak command. On the forward display Ashfang bears down. Deka in the command chair; Tactical at the console; Venn at the coordination station.
  - TACTICAL: Ashfang closing. Impact vector.
  - DEKA: Prow shields.
- P2 — Small. Tactical's targeting line runs straight to Ashfang. The same image shows civilian skiffs strung out beyond her.
  - TACTICAL: Clear line to Ashfang.
  - DEKA: Not beyond her. Civilian skiffs downrange.
- P3 — Large. Ashfang's fire bites into Thunderbreak's prow shields. On the bridge Venn looks to Deka and says nothing. *(silent)*

*Venn-arc change (plan V2): the ship orders move to Deka word for word. The silent last panel shows Venn not countermanding her, so the new chain of command needs no line.* (4 balloons)

- `charactersInline` → Tactical, Commodore Ella Venn, Lieutenant Erin Deka
- `summary` → Deka declines a clear shot at Ashfang because fragments and field effects would strike the civilian skiffs beyond her; Venn does not intervene.
- `pageLayout.visualPriority` → Focus visual weight on panel 3: Ashfang's fire bites into Thunderbreak's prow shields while Venn watches Deka hold fire. Smaller beats remain fully readable.
- `directionInline` → Tactical has a direct line to Ashfang, but the wider approach includes civilian skiffs beyond Billie's hull. Weapons impact, fragments and reciprocal-field effects would endanger them. Deka, in command of Thunderbreak, orders the prow shields reinforced and lets a legal military target pass; Venn, at the coordination station, does not intervene. The choice costs shield margin and gunnery opportunity; Thunderbreak remains capable of later defensive fire.

### P09 — dialogue unchanged
- P1 — Skiff Four drifts outside the marked corridor. Inset: its adult pilot in the cockpit, searching for the lane. Tess's voice comes over the skiff's speaker.
  - TESS: Skiff Four, you're outside me.
  - SKIFF FOUR PILOT: Pike drove us off the mark. I can't see the lane.
- P2 — Small. Gravefire's bridge: Tess at the helm rail, eyes on the skiff's track, points the pilot to her own stern lights.
  - TESS: Find Gravefire's stern lights.
  - SKIFF FOUR PILOT: I've got your stern.
- P3 — Large. Exterior: the skiff falls in one ship-length behind Gravefire's stern lights and matches its turn toward Fleet shadow.
  - TESS: One ship-length back. Match my turn.

*Unchanged dialogue; it already works. FP's "Yes, the ugly one" was left out: no quips while the skiff is lost. Mapping only.* (5 balloons)

### P10
- P1 — Broken Oath fires past the civilian lane at a Fleet escort while its camera drones frame the shot. *(silent)*
- P2 — Small. The shot clips a lane-boundary fixture; fragments strike Skiff Four and knock out one aft steering jet. *(silent)*
- P3 — Large. Skiff Four slews sideways on its damaged jet while Gravefire corrects to stay ahead. Inset: on Broken Oath's bridge, Pike and his officer watch the drone replay of that same moment.
  - OFFICER: The skiff was in the frame.
  - PIKE: We missed it.

*Adds FP's two-line inset to a silent page. "We missed it." plays against the art of the skiff spinning on its broken jet. It is denial, not a joke (Pike has no comedy after Shatterforge).* (2 balloons)

- `charactersInline` → Oren Pike
- `directionInline` → Pike fires across the civilian lane toward a Fleet escort to capture a dramatic hit for his camera drones. The shot clips a structural fixture on the lane's boundary, throwing physical fragments into Skiff Four. Its starboard aft steering jet is knocked out and its patched port cargo fairing is scored. It can still thrust forward but has poor lateral control. This is material impact and debris, not a shock wave in vacuum. The camera drones record the shot and the civilian consequences; the pilot struggles to remain behind Gravefire. A small inset shows Pike and his officer on Broken Oath's bridge watching the drone replay.

### P11
- P1 — Arena Vault. The Raid Mask studies the occupancy overlay of the Gate, civilian traces lit inside the approach.
  - RAID MASK: Burn the Gate.
- P2 — Small. The emissary points at the civilian traces; the Raid Mask does not turn its head.
  - EMISSARY: Civilian traffic is still inside.
  - RAID MASK: Then our ships will find them there.
  - EMISSARY: The crews will ask if we knew.
  - RAID MASK: You may tell them we did.
- P3 — Large. The emissary sends the order. Beyond the vault's display, Triarch warships swing onto the outer attack axis. *(silent)*

*Adds FP's "You may tell them we did." Polite, formal and final, it is the register target for institutional menace. The order goes out on a silent panel.* (5 balloons)

### P12 — silent, unchanged
- P1 — A massed volley fires in time with the Gate's stabilization pulse. *(silent)*
- P2 — Small. On instruments, targets show offset repeat returns in their recent positions; the real ships stay physically whole. *(silent)*
- P3 — Large. A Triarch formation holds and recalculates amid multiplying false returns, with civilian traffic moving below. *(silent)*

*Unchanged; silent on purpose.* (0 balloons)

### P13
- P1 — Thunderbreak command. Jia on a research comm feed, her echo density plotted against the volley timing. Venn at the coordination station; Deka in the command chair.
  - JIA: Venn, break the synchronized volleys.
  - VENN: What happens if we don't?
  - JIA: Each pulse locks another return to the Gate. Your firing clock is feeding it.
- P2 — Venn speaks on the task-group channel. Deka turns to Tactical and gives Thunderbreak's order.
  - VENN: Task group, off the volley clock. Point defense by local solution only.
  - DEKA: Thunderbreak acknowledges. Break the firing clock.
- P3 — The next Gate pulse throws fewer false returns. Jia, on the feed, is not satisfied.
  - JIA: That's a response. Not an explanation.
- P4 — Naomi in Sunlash's cockpit, answering by comm, swings her escorts onto manual lane vectors; the civilian traffic follows her turns.
  - VENN: Naomi, get the traffic off common targeting time.
  - NAOMI: Sunlash will mark the lane by hand. Follow my turns.

*Venn-arc change: Venn takes the task group off the clock, and Deka executes for Thunderbreak (FP Scene 5). Jia's added line keeps the science provisional, as the plan requires, without a lecture.* (8 balloons)

- `charactersInline` → Commodore Ella Venn, Lieutenant Erin Deka, Jia Morgan, Captain Naomi Sol
- `directionInline` → Jia is present through a clearly identified research communications feed, comparing the Gate's live echo density against Calm Corridor measurements. Venn is physically aboard Thunderbreak at the coordination station and Deka commands the ship; Naomi replies remotely from Sunlash, never appearing as a physical command-deck visitor. Venn takes the task group off synchronized volleys but keeps local point defense; Deka executes that aboard Thunderbreak. This is distinct from Thunderbreak's later full offensive stand-down. The next pulse creates fewer echoes, showing Jia's falsifiable intervention works partially. Naomi's escorts use practical visual and manual lane cues while target clocks disagree.

### P14
- P1 — Splash. A battered Scythe of Saville, scorched and running on jury-rigged thrust, limps out of the outer Rift at twilight. Damaged Shard ships trail it at uneven distances. *(silent)*
- P2 — Small inset. Gravefire's bridge: Tess's hand closes on the control rail. Abby's voice comes over the bridge speaker. Her helm officer looks at Tess, then back at his instruments.
  - ABBY (comm): Gravefire, tell Tess I owe her a radiator.
  - TESS: Abby?
- P3 — Small inset. Tess's plot: Scythe's track runs straight into the approach the Triarch guns are lining up to fire through. Tess doesn't let go of the rail.
  - ABBY (comm): The relay died. We took the long way.
  - TESS: Later. You're flying into their guns.
  - ABBY (comm): I know.

*Gives RF the reunion it lacked, from FP Scene 6, with Abby heard but not seen and the ship identified first. Abby's radiator line keeps Gravefire's I4 damage alive. Tess's "Later" is care given as an instruction, and "I know" hands straight to P15.* (5 balloons)

- `charactersInline` → Tessa Banks
- `directionInline` → Scythe of Saville emerges from the outer Rift with its established refit silhouette, scorched plating and jury-rigged thrust inherited from Shatterforge. Several surviving Shard vessels trail it irregularly: not a triumphant squadron or pristine rescue force. The Triarch's heavy ships continue preparing the outer Gate attack; Scythe enters the path they intend to use. Identify Abby's ship visually in the splash before any line is spoken. In the two insets Abby is heard over Gravefire's bridge speaker and is not shown; Tess is on Gravefire's bridge.

### P15 — dialogue unchanged
- P1 — Inside the scarred Scythe, Abby, visibly exhausted, opens a channel to the surviving captains and turns her own ship first.
  - ABBY: If you're still with me, shields on the convoys.
- P2 — Small. A Shard captain on a comm tile answers, Triarch targeting light crossing his face; behind him a second captain's ship holds back.
  - SHARD CAPTAIN: Triarch guns are tracking our broadside.
- P3 — Large. Scythe's battered shield spreads over the exposed skiffs. The captain who held back turns in after it, putting his own hull in the line of fire.
  - ABBY: Stay behind Scythe. I'll take the first strike.

*Unchanged dialogue; three balloons by design. Abby asks rather than commands, and the hesitant captain's turn carries the page without a line.* (3 balloons)

### P16 — dialogue unchanged
- P1 — Gravefire's bridge. Tess flies close beside Skiff Four, whose starboard aft steering jet is visibly destroyed, and calls Ashfang.
  - TESS: Pike's fire has Skiff Four pinned. She's down a steering jet.
- P2 — Ashfang's command deck. Billie on the comm with Tess, looking at the only open gap; Broken Oath's tracking weapon mast covers it.
  - BILLIE: How much room do you need?
  - TESS: A ship's width. His guns own it.
  - BILLIE: You could have called Abby.
  - TESS: I'm calling the ship that can see Pike's mast.
- P3 — Billie keeps talking while her hands run her own attack line to the mast on the plot. Tess, on the comm tile, doesn't look away from the skiff.
  - BILLIE: You still trust me to fire past that skiff?
  - TESS: No. I trust you not to let Pike hit it again.
  - BILLIE: Keep your pilot ready.

*Unchanged dialogue; it already works ("No. I trust you not to let Pike hit it again."). Fixes the defect: Billie no longer calculates "silently" while she speaks. She measures the line on the plot as she talks.* (8 balloons)

### P17
- P1 — Exterior. Sunlash and the Verge escorts drop their offensive target boxes and hold their manual convoy vector. Inset: Naomi in Sunlash's cockpit, reporting by comm.
  - NAOMI: Verge escorts are off target lock. Skiff Four is still inside the lane.
- P2 — Thunderbreak command. On the display, Broken Oath's live weapon mast. Deka in the command chair; Tactical at the console; Venn at the coordination station, speaking to Deka.
  - TACTICAL: Broken Oath's guns are live.
  - VENN: Thunderbreak follows the Verge. Weapon reserve into the civilian shield.
  - DEKA: That puts our prow under his mast.
  - VENN: I know. I'm asking anyway.
- P3 — Small. A young officer runs the numbers on his console twice. Deka watches him.
  - DEKA: Find an error?
  - YOUNG OFFICER: No, ma'am. I was hoping to.
  - DEKA: So was I.
- P4 — Large. Thunderbreak swings its prow into the gap, shields swelling over the skiffs, its offensive batteries dark. Beyond it Saville's captains drop their offensive locks next, still interposed against the Triarch hulls, which stay armed.
  - DEKA: Break offensive lock. Keep the skiffs behind our prow.

*Venn-arc change (plan V2): Venn asks, Deka names the cost, then gives the order. "I know. I'm asking anyway." is Venn owning the cost. The young officer's "I was hoping to" (FP Scene 7) is the signature beat. Fixes Naomi missing from the cast, and drops "other Fleet ships take the same risk" (the stand-down is Thunderbreak's only).* (9 balloons)

- `charactersInline` → Commodore Ella Venn, Tactical, Lieutenant Erin Deka, Captain Naomi Sol
- `summary` → Verge escorts drop offensive locks first; at Venn's request Deka makes Thunderbreak a shield under Pike's mast, and Abby's bloc drops its locks after them.
- `pageLayout.visualPriority` → Thunderbreak becomes a shield and ceases targeting under Deka's order: show this as altered ship behavior.
- `directionInline` → After hours of battle, under dark skies, Naomi's Verge escorts give up offensive target locks while keeping manual civilian vectors. She reports from Sunlash by comm. Venn, at the coordination station, asks Deka to follow; Deka names the risk to her ship, then orders Thunderbreak's offensive targeting abandoned and its weapon reserve put into the civilian shield. This is separate from Page 13's cancellation of synchronized volleys, when independent defensive fire remained available, and it applies to Thunderbreak only. Thunderbreak exposes its prow to Pike. Only after this visible commitment do Abby's captains also release offensive locks while retaining protective shields. The order of full lock drops is Verge, Thunderbreak, Saville bloc. Triarch attack hulls remain armed and have not consented.

### P18
- P1 — Broken Oath's bridge. Pike fires again across the civilian exit while every other ship has stopped aiming.
  - PIKE: They've dropped lock. Fire!
- P2 — Billie on Ashfang's command deck, on comm to Pike, as Ashfang slides in behind Broken Oath. Outside, Pike's mast stays trained on the trapped skiff.
  - BILLIE: Break off the skiff.
  - PIKE: You came here with us.
  - BILLIE: Yes. That's why I'm close enough.
- P3 — Ashfang makes one precise strike: Broken Oath's weapon mast fails, hull and engines intact. *(silent)*
- P4 — Small. Gravefire leads the damaged Skiff Four through the opened gap behind Thunderbreak's shielded prow. *(silent)*
- P5 — Large. Out on the outer approach the Triarch guns hold, still pointed at the Gate, with layered shields and flickering echo returns between them and a clean shot. *(silent)*

*FP Scene 8's exchange replaces "I'm taking the Gate." Billie's "That's why I'm close enough." is the signature: the art has just placed Ashfang behind him. The last three panels stay silent.* (4 balloons)

### P19
- P1 — Relic Court combat record. Dominion at the replay; Selene brings up the timestamped break-lock sequence from Fleet, Verge and Shard instruments.
  - DOMINION: Fleet held the Gate.
  - SELENE: Sol's escorts. Then Thunderbreak. Then Saville's captains.
- P2 — Dominion does not dispute the telemetry. Selene keeps working.
  - DOMINION: I know who moved when.
  - SELENE: Then why do you want only Fleet named?
  - DOMINION: Because my captains were watching.
- P3 — Venn on a secured feed from Thunderbreak's coordination station. Dominion looks at her for a long beat. Selene adds Pike's last shot and Ashfang's mast strike to the record.
  - VENN: Then name them in order. I'll sign it.
  - SELENE: And Pike fired until Ashfang took his mast.
- P4 — The live feed: armed Triarch ships still outside the approach.
  - DOMINION: And the Triarch?
  - SELENE: Still armed outside the approach.

*Plan A3 and V2 applied. Dominion's reason is cut to "Because my captains were watching." Venn's one new line puts her name behind the ordered record, the rise to politics. Selene's list is trimmed to the order itself.* (9 balloons)

- `charactersInline` → Archivist Selene Stormwell, Admiral Cael Dominion, Commodore Ella Venn
- `summary` → Selene rejects a Fleet-only victory record with corroborated timestamps and Venn puts her name to the ordered record; the unresolved Triarch standoff keeps the next political confrontation alive.
- `directionInline` → Selene compares independently timestamped Fleet, Verge and Shard instrument records against the public camera evidence. The reliable lock-break sequence is Verge escorts, Thunderbreak, then Saville's bloc; this does not erase Scythe's earlier decision to interpose defensively or Jia's earlier volley synchronization intervention. Dominion sees why a simple Fleet victory claim cannot account for the evidence. Venn joins by secured feed from Thunderbreak's coordination station and backs the ordered record. The record can confirm hull action and timing but not assign one commander ownership of every choice. A live view shows the Triarch force maintaining an armed perimeter. Treat Selene as a skeptical historical analyst using measurements, not as a mystical keeper of truths. Keep the exchange pointed, not procedural theater.

### P20 — silent, unchanged
- P1 — Dawn. Traffic passes the scarred Gate pylons while wary warships hold a temporary separation. *(silent)*
- P2 — Small. Skiff Four limps through under escort, its steering jet still destroyed and its fairing scored. *(silent)*
- P3 — Large. Broken Oath pulls slowly away, engines live, weapon mast ruined; Ashfang keeps its distance; the Triarch hulls wait beyond the approach, guns ready. *(silent)*

*Unchanged; silent on purpose.* (0 balloons)

### P21 — silent, unchanged
- P1 — Gravefire's bridge. Tess watches Skiff Four's damaged approach to a safe berth on the main display. *(silent)*
- P2 — Only when the skiff is secured does Tess set her headset down and rub the mark behind her ear. *(silent)*
- P3 — Around her the bridge crew start damage checks. Tess sits still, no line and no victory pose. *(silent)*

*Unchanged; silent on purpose. FP's "Say it again." is a good Tess line, but RF's direction asks for no dialogue here, and the silence holds.* (0 balloons)

### P22 — silent, unchanged
- P1 — Wide orbit. Auric Gate's damaged pylons, with ordinary transit still underway. *(silent)*
- P2 — Small. The surviving factions hold separate, uneasy positions; the Triarch guns stay beyond the approach. *(silent)*
- P3 — Large. The view comes back to the civilian route passing through the scarred but working Gate. *(silent)*

*Unchanged; silent on purpose.* (0 balloons)
