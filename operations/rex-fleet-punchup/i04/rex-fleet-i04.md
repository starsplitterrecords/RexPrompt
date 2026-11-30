# Rex Fleet Issue 4: punch-up proposal (OPS-0059, WR)

**Status: proposal for publisher approval (Option B). Nothing is compiled.** Base: origin/main `c2fe51ee`. Machine-readable version: `rex-fleet-i04.json`.

1. **Pages.** Dialogue changes on 18 of 31 story pages. The other 13 are unchanged because they already work: P02, P03, P10, P17, P18, P21, P22 and P26–P31. All 31 pages move to clean panel mode, with drawable actions and every line assigned to a panel. Cover, editorial, cast and teaser are untouched. Every page has 6–9 balloons except four kept as designed: P03 (4), P17 (5), and P28 and P31 (silent).
2. **Three best improvements.**
   - P19: the junior officer answers "Standing orders say hold" with "I've read them."
   - P23: Selene says "I don't prefer facts, Admiral. I enter them."
   - P07: Abby says "I trust you." and Tess answers "That's worse. Now I have to be careful."
3. **Protected facts.**
   - P07 and P24 now say best friends, not sisters, in the summary, visual priority, direction and P07 panel action.
   - The evacuee family is written as "Mother" and "Child". Her handle is unchanged.
4. **You decide.**
   - (a) P26 adds one silent beat, the Neighbor giving the kettle back. Keep it or cut it?
   - (b) P05 gives Dominion a jab at Venn: "Your predecessor treated limits as invitations." Keep it, or return to the plain closing line?
   - (c) Directions on P12 and P15–P18 seem to have slid one page from where they belong, and P26's describes P22's crossing; see below. They are not changed. Should WR realign them in the compile pass?
5. **Verified.** I applied this JSON to a scratch copy outside the repo and ran the real assembler (`tools/assemble_recipes.cjs`).
   - All 36 units assemble.
   - On every story page, every dialogue line starts with "Panel N —", and every proposed line appears verbatim.
   - The five non-story units are byte-identical to the current recipes.

**Defect found, not changed (direction text attached to the wrong pages).** The `directionInline` on these pages describes another page's action:
- P15 (Naomi and the wingman) has Abby forcing Pike to turn his ship.
- P16 (Billie's shot) has the crossing opening, which is P13.
- P17 (the tugs scatter) has Naomi holding the exit, which is P15.
- P18 (Pike turns) has Billie's burst, which is P16/P17.
- P26 (arrival) has the crossing completing, which is P22.
- P12 (cake) carries a Thunderbreak-command note and a "three-screen geometry" note.

These are sent to the image model as [DIRECTION]. They could draw Abby and Pike onto Naomi's page. A realignment would change direction text, and this pass changes direction only for protected facts, so it needs your word.

**For COS, outside WR page work.**
- `characters.json` still calls Abby and Tess sisters. That text reaches the I4 cover, cast and end matter (CAN B2).
- The P09 summary and visual priority still describe the old ink-price anecdote ("wry account of former business"). They can be refreshed when P09 compiles.

## Pages

### P01
- P1 — Pre-dawn in the inhabited Tal Corvus warrens. The mother fastens a stubborn heater strap on her daughter, who stands on a battered crate. Beside them the Mechanic jabs a finger at the Neighbor; behind, a queue of families holding only what they can carry.
  - MECHANIC: You still have my kettle.
  - NEIGHBOR: I gave that back in spring.
- P2 — The Mechanic and the Neighbor nose to nose; the Neighbor holds up a dented saucepan as evidence. The mother laughs despite herself, eyes still on the departure doors.
  - MECHANIC: You gave back a saucepan. A kettle has a spout.
  - NEIGHBOR: You never said the spout was part of the loan.
  - MOTHER: They've been having this fight since before she was born.
- P3 — Large. The child chalks Gravefire's silhouette on the crate, then looks past the adults toward the dock where Gravefire waits at the berth. The mother crouches beside her.
  - CHILD: Do they know we're coming?
  - MOTHER: They know. Stay by me.

*One line changed. The mother's saucepan line explained the joke; FP's "since before she was born" tells us this is a neighbourhood with history and sets up the kettle's return on P26. "Keep your place by me" tightened to "Stay by me."* (7 balloons)

### P02 — dialogue unchanged
- P1 — In the cramped waiting shelter the child chalks ship silhouettes on the unlettered crate. The Neighbor kneels to inspect the drawing while the mother repacks a bag.
  - NEIGHBOR: That's supposed to be a Fleet cruiser? You've made it prettier than the real thing.
  - CHILD: It's supposed to have room for everybody.
- P2 — The Mechanic, a retired dock hand, spreads his hands as if describing a building; the Neighbor objects with a vigorous shake of the head.
  - MECHANIC: There was a bakery up on Furnace Walk. Always warm. Couldn't bake bread to save their lives.
  - NEIGHBOR: Their rolls were excellent.
  - MECHANIC: They used the rolls to prop the doors open.
- P3 — The queue creeps forward. The mother lifts the heavy bag, then sets it down so her daughter can finish the last line of her drawing. The Mechanic and Neighbor stand together, the argument over. The crate stays behind as they move.
  - MOTHER: I liked the jam.
  - MECHANIC: Nobody's arguing with the jam.
  - CHILD: Can we come back for my drawing?
  - MOTHER: I hope so.

*Unchanged dialogue; it already works (the cruiser "prettier than the real thing" and the jam). The panel actions now say who is in each frame.* (9 balloons)

### P03 — dialogue unchanged
- P1 — Splash. The established, repaired heavy cruiser Thunderbreak comes out of reciprocal transit over Tal Corvus, its escorts peeling off to their stations. No portal effects. *(silent)*
- P2 — Inset: at a shelter window the mother, the child, the Mechanic and the Neighbor watch the ships darken a slice of the sky. The Mechanic and the Neighbor have stopped arguing.
  - NEIGHBOR: Well. They didn't send a small one.
  - MECHANIC: That's what worries me.
- P3 — Inset: the child grips her mother's sleeve. Through the window Gravefire waits at the dock under the Fleet formation; the third-window beacons are still dark.
  - CHILD: Is it ours?
  - MOTHER: Not exactly.

*Unchanged dialogue; four balloons by design. "Not exactly" carries the issue's question with no help. Actions made drawable, so "humor stops" became the two men no longer arguing.* (4 balloons)

### P04
- P1 — Thunderbreak's repaired command bridge. Acting Commander Deka, one hand on the worn arm of the command chair, frowns at a hum under the deck plates. Helm works the station.
  - DEKA: That vibration again?
  - HELM: Only when she's cold, ma'am.
- P2 — Deka and Helm, dry and easy, both still working their stations.
  - DEKA: Someone told me we repaired it.
  - HELM: We repaired the rattle. She found a new one.
- P3 — Small. Tactical turns from the console to Deka. On a plain plotting surface beside her sit the separate Verge and Shard ships at the departure mouth and the far exit.
  - TACTICAL: Third-window screen orders, ma'am. Weapons release stays with Admiralty.
  - DEKA: And the Commodore?
  - TACTICAL: The finding stands. The ship stays yours.
- P4 — Large. Deka settles into the chair and gives the order; outside, Thunderbreak's armored flank swings toward the civilian crossing, its gun batteries dark.
  - DEKA: Helm, give the civilians our armored side. Easy turn. No surprises.

*Tactical's three-fact briefing became a question and answer. Deka asking "And the Commodore?" shows her loyalty without a speech, and "The ship stays yours" hands her the command. Cut "Send her the ship's status", which implied a channel to Venn and could read as Venn advising (CAN B4.4).* (8 balloons)

### P05
- P1 — In the working Relic Court, Dominion watches the live crossing route. Deka appears on a secured Fleet feed from Thunderbreak's bridge.
  - DOMINION: I need that screen intact when the civilians start moving.
  - DEKA: So do I, Admiral.
- P2 — Dominion, formal and unhurried; Deka, upright on the feed.
  - DOMINION: Then we understand each other.
  - DEKA: On the route, yes. Disabled ships don't read orders, sir. They drift across them.
- P3 — Deka puts an unlettered trajectory plot on the feed: a powerless civilian tug drifting beyond the defensive line. Dominion studies it; neither has an easy answer.
  - DOMINION: One rescue could expose every ship still behind it.
  - DEKA: And leaving it would be a decision too.
- P4 — Dominion leaves the restriction where it is. The feed closes. Deka takes one measured breath and turns to the bridge crew waiting on her.
  - DOMINION: Your predecessor treated limits as invitations, Lieutenant. Make sure you can defend whatever you decide.
  - DEKA: Yes, sir.

*Deka's "less certain about a ship that can't stay on it" became FP's concrete "Disabled ships don't read orders. They drift across them." Dominion's closing now carries the Venn shadow ("Your predecessor treated limits as invitations"), and Deka's "Yes, sir" takes it without answering back. That is the page's subtext.* (8 balloons)

### P06
- P1 — On a wind-shorn Tal Corvus gantry above working civilian skiffs, Abby sets down a simple route sketch. Billie arrives with a battered flight helmet under her arm; Pike points at it.
  - PIKE: That's my helmet.
  - BILLIE: You lent it to me.
- P2 — Pike holds out his hand. Billie tucks the helmet tighter. Abby keeps her eyes on the sketch and does not referee.
  - PIKE: Seven years ago.
  - BILLIE: Good equipment lasts.
- P3 — Small. Abby turns the sketch toward Gravefire's position at the departure mouth. Billie's grin goes flat.
  - ABBY: Civilian ships go through here. Nobody fires across their path.
  - BILLIE: Tell your own crew.
  - ABBY: I'm telling you what happens to families if you don't.
- P4 — Large. Pike angles his camera drones toward Broken Oath. Abby holds his eye until he glances down at the skiffs below. The captains walk off in different directions, nothing agreed.
  - PIKE: My cameras will have the whole crossing.
  - ABBY: Try looking at it without them.

*Ten balloons cut to nine. Cut Abby's "Is that an apology?", which broke her refusal to referee; her silence does that work now. Billie's "You can tell your own crew what to do" became the laconic "Tell your own crew." (her released register).* (9 balloons)

### P07
- P1 — At the dockside maintenance rail, Tess inspects a stubborn seam in her repaired Shard flight coat while Abby, needle in hand, finishes an awkward stitch. The last ordinary minutes before departure.
  - TESS: You've made it worse.
  - ABBY: It's holding. You taught me this stitch.
  - TESS: Half of it. You got impatient.
- P2 — Tess plucks the route slate from Abby's hand. Her finger rests on Gravefire's mark at the departure mouth, directly opposite Billie's projected approach.
  - TESS: Hang on. That's Billie's approach. Opposite mine.
  - ABBY: I couldn't move her. I need you there.
- P3 — Small. Tess looks at Abby, not at the slate.
  - TESS: You could've started with that.
  - ABBY: I trust you.
  - TESS: That's worse. Now I have to be careful.
- P4 — Large. Tess pockets the slate and fixes the seam herself, then squeezes Abby's shoulder as she passes and walks toward Gravefire, calling her crew. Abby watches her go.
  - TESS: I'll bring those people out. Billie can be angry at me afterward.

*Protected fact: they are best friends, so the summary, visual priority, panel action ("The sisters argue") and direction ("family damage") are corrected. Eleven balloons cut to nine. FP's "I trust you. / That's worse. Now I have to be careful." replaces the explanatory "Would it have changed your answer?" exchange. The hurt and the shoulder squeeze sit in one silent gesture.* (9 balloons)

- `summary` → Abby and her best friend Tess tease each other with years of practice, before Tess realizes she has been placed opposite Billie and refuses to make the evacuation a private feud.
- `pageLayout.visualPriority` → Story-first visual priority: Abby and her best friend Tess tease each other with years of practice, before Tess realizes she has been placed opposite Billie and refuses to make the evacuation a private feud.
- `directionInline` → The simple route board locates Gravefire at the mouth and Naomi at the receiving end; the dangerous overlap is Ashfang's predicted approach. Abby has no secret control over Billie. Tess accepts the assignment because she can protect civilians, not because a renewed confrontation with Billie is a mission in itself. Keep the strain between these two best friends since Issue 3 in Tess's body language.

### P08
- P1 — Halev walks through Auric's freight hall past stacked grain pallets. A dockhand thumps a heater bank that won't start.
  - DOCKHAND: These units take longer every season.
  - HALEV: So do I. They still expect me to start before dawn.
- P2 — Naomi on a comm screen from a freezing Tal Corvus boarding area, a real family in coats behind her.
  - NAOMI: Chris, I've got people boarding in coats they'll sleep in. Tell me the heaters work.
  - HALEV: They do. The freight hall is the problem.
- P3 — Halev looks at the pallets filling the floor; his staff wait on his word.
  - HALEV: The next grain ship needs that floor. If we fill it with beds, we can't unload.
  - NAOMI: Then when it arrives we can have this argument with warm people.
- P4 — Halev waves the heaters through. Workers roll beds onto the freight floor while others stand beside the displaced grain pallets.
  - HALEV: Open the hall. Tell the freight crew I'm coming down to help move the pallets.

*Cut one line. Naomi's "A floor is a floor until somebody has to sleep on it" was a second wit in a scene that already lands "argument with warm people" (one wit per scene). Otherwise unchanged; Halev taking the cost on himself already works.* (7 balloons)

### P09
- P1 — Bandaged, Jex hooks a busy broker's chair with his foot and drags it to his cramped route desk. A personal channel on his desk sits unanswered.
  - BROKER (off): That's my chair.
  - JEX: It's a loan. You'll get it back when you stop charging people to sit down.
- P2 — Split comm: Halev at his Auric desk. Jex flicks the trace across, three lines converging.
  - JEX: Three ships, three intercepts. Somebody wants your escorts in three places tonight.
  - HALEV: How sure are you?
  - JEX: Sure enough to send it before I've written the invoice.
- P3 — Small. Halev looks from the trace to Jex. Jex doesn't meet his eyes. *(silent)*
- P4 — Large. Jex's glance goes to the unanswered channel.
  - JEX: Get it to Naomi. And if Tali's name turns up on any arrival list — any list — I hear first.
  - HALEV: I'll call you myself.

*Replaced with the approved calibration sample, verbatim. The page layout's panel 3 and 4 scales now match the sample (small, large); that is the only layout change in the issue. The Broker speaks off-panel.* (7 balloons)

- `pageLayout.panels[3].scale` → small
- `pageLayout.panels[4].scale` → large

### P10 — dialogue unchanged
- P1 — Sunlash's cramped, worn cockpit. The co-pilot drinks something terrible from a reusable cup; Naomi, prepping to undock, eyes it.
  - CO-PILOT: It's coffee. It comes from a bean.
  - NAOMI: So does castor oil. Wouldn't put it in my breakfast.
- P2 — Small. Jex's three-track trace lands on the cockpit display. Naomi runs a gloved finger to the far, receiving end of the civilian route.
  - CO-PILOT: Jex's trace. Three ships, all converging.
  - NAOMI: Tess is covering the launch. They're counting on us being late at the other end.
  - CO-PILOT: We're not late.
- P3 — Large. Sunlash pulls out ahead of the first civilian skiff toward the receiving end. The co-pilot flies without another word; the cup sits on the console.
  - NAOMI: Not yet. Bring us around. And throw that drink out before it eats the cup.

*Unchanged dialogue; it already works. "So does castor oil" is Naomi in the publisher's register, and the coffee runs to P15. The panel 2 action had a negative instruction ("no mystical knowledge"), now replaced with a drawable gesture.* (6 balloons)

### P11
- P1 — Ashfang Marauder's practical galley next to command. The crew share a rare decent meal; Billie straddles a bench, back to the bulkhead, and starts the story.
  - BILLIE: Customs office on a one-berth rock. Five guards, and a chief who once arrested his own wife for using the wrong door.
- P2 — Flashback inset inside the anecdote: a small frontier customs room. A severe woman in a spotless coat carries her own chair in and sets it opposite the chief. No readable signs.
  - BILLIE: Woman walks in carrying a chair. Sits down. Asks why his inspection's six hours late.
  - CREWMATE: Whose inspection?
  - BILLIE: That's what he asked. She looked offended.
- P3 — Flashback: the clerks dig through ledgers, apologetic, while the woman points at their filing. Through the window, dockers unload crates of boots from her ship.
  - BILLIE: By noon his clerks were redoing a year of books and apologizing for their handwriting.
  - CREWMATE: What did she steal?
  - BILLIE: Nothing. They unloaded her boots while she criticized their filing.
- P4 — Back in the galley the crew laugh; one unconvinced crewmate leans in. A duty light flashes. Billie finishes before she stands.
  - CREWMATE: And who was she?
  - BILLIE: Someone who didn't fancy paying docking fees. I bought her dinner.

*Twelve balloons and 152 words cut to nine and about 90, per CAN. The best beats stay (the chair, "She looked offended", the handwriting, the dinner). The anecdote is now told in Billie's clipped register rather than as a raconteur's set piece.* (9 balloons)

### P12
- P1 — Broken Oath's working mess beside a modest camera-control station. Pike confronts the cook, who holds an empty serving tray; nearby crew watch, enjoying an argument they've heard before.
  - PIKE: There is a principle involved.
  - COOK: You ate the first slice.
- P2 — Pike lays a hand on his chest. A crewmate eyes the last slice under a cover on the counter.
  - PIKE: I tested the cake. That's command responsibility.
  - CREWMATE: Then the last one's ours.
  - PIKE: The last slice is ceremonial.
- P3 — Small. Pike, finger raised mid-defence; the cook folds his arms.
  - COOK: What ceremony?
  - PIKE: I'm still developing that part.
- P4 — Large. An officer leans in at the open hatch. Pike straightens his coat for a camera drone; behind his back the cook eats the last slice.
  - OFFICER: Captain, the civilians are boarding.
  - PIKE: Cameras to the docking side.

*Twelve balloons cut to nine. The crewmate's lecture became "Then the last one's ours." The cook's closing explainer is gone, so the cook silently eating the slice behind Pike's back is the punchline. Pike's register lines ("command responsibility", "still developing that part") are kept.* (9 balloons)

### P13
- P1 — Inside the civilian skiff, the mother fights the stubborn latch on an overhead locker. Her daughter sits beside the Mechanic holding a folded scrap with her ship drawing copied on it; the Neighbor across from them.
  - CHILD: Does the ship have a kitchen?
  - NEIGHBOR: Not one you'd want to see.
- P2 — The civilian pilot runs ordinary checks up front as the engines start to shake the cabin. The Mechanic and Neighbor bicker; the mother finally laughs.
  - MECHANIC: You'd know. You've got my kettle.
  - NEIGHBOR: You're taking that grudge all the way to Auric?
  - PILOT: Everybody seated, please. We're leaving.
- P3 — Small. Through the skiff window the green third-window markers light up across Tal Corvus for the first time; Gravefire draws the skiffs away from the berth. The child presses to the glass, the mother beside her.
  - MOTHER: There you go. We're moving.
  - CHILD: I can see the green lights.
- P4 — Large, wide: the whole crossing in one image. Skiffs move from Tal Corvus toward Auric, Gravefire beside them, Sunlash ahead at the far exit, Thunderbreak outside the line. Hostile craft wait beyond the safe course. *(silent)*

*One line fixed. "You're really going to carry that into space?" had no clear referent; it is now "You're taking that grudge all the way to Auric?". The geography panel is silent so the art carries it.* (7 balloons)

### P14
- P1 — Gravefire's compact repaired bridge. Tess at the helm watches Ashfang's associated skiffs edge too close to the civilian departures.
  - TESS: Thunderbreak, Billie's crowding the families. I can bring the tugs out. I can't turn them twice.
- P2 — Thunderbreak's bridge. Deka on an ordinary ship-to-ship channel while an officer marks where the cruiser can put its armor without blocking the route.
  - DEKA: Then we'll put Thunderbreak between them. It won't be a fast turn.
  - TESS: I'd worry if that ship turned fast.
- P3 — Exterior: Thunderbreak's repaired armored flank slowly turns to shield the civilian craft; Gravefire keeps guiding them.
  - TESS: And keep your guns off their noses. A frightened pilot doesn't check where they're pointing.
  - DEKA: Batteries stay dark.
- P4 — Close on Tess, Thunderbreak's dark gun batteries filling her viewport. Inset: Deka, still watching the plot.
  - TESS: Thank you, Lieutenant.
  - DEKA: Get them home, Captain.

*Tess's warning about the guns, from FP, sets up the exact way Billie's shot goes wrong on P16 and P17, and the officer echoes it on P16. "Our guns remain inactive" became "Batteries stay dark." Tess's thanks no longer explains itself ("I can use that").* (7 balloons)

### P15
- P1 — Sunlash holds the receiving end of the moving civilian line. The co-pilot points at an armed craft coming in from the direction Jex marked.
  - CO-PILOT: There's the ship Jex marked.
- P2 — Split: a Verge wingman in his cockpit, a lock warning flashing; Naomi in Sunlash's cockpit.
  - WINGMAN: They've got a lock on us. Permission to answer it?
  - NAOMI: Denied. You chase him, those skiffs meet the next one alone.
- P3 — Small. The wingman, jaw tight, swings back in beside the civilian skiffs.
  - WINGMAN: So we just sit here and let them aim?
  - NAOMI: Yes. Where the families can see you.
- P4 — Large. The attacker hangs beyond the convoy, which keeps coming toward Sunlash with no shot fired. In the cockpit the co-pilot looks into the cold cup.
  - CO-PILOT: Coffee's gone cold.
  - NAOMI: It was dead when you poured it.

*Naomi now answers in orders: "Denied." and "Yes. Where the families can see you." That is blunt and proud, the publisher's register. The coffee joke stays as the release once the danger holds off.* (7 balloons)

### P16
- P1 — Ashfang's functional bridge. Billie watches the civilian skiffs slide past her boundary on the plot; her weapons officer turns from his console.
  - OFFICER: The civilian tugs are tight enough together already.
- P2 — Billie stares at the common-channel display: Gravefire leading the skiffs, Ashfang shown outside the line.
  - BILLIE: Abby drew a line and forgot we're on the map.
  - OFFICER: Their pilots can't tell which way our guns are pointed.
- P3 — Small. Billie leans over the weapons console. The officer's hand hovers.
  - BILLIE: One burst ahead of them. Clear space, no hulls.
  - OFFICER: Captain—
  - BILLIE: I said no hulls. Fire.
- P4 — Large exterior: the burst crosses clear space ahead of the tugs and strikes no ship. A heavily loaded civilian pilot flinches at the flash. *(silent)*

*Billie's "They think Abby drew a line and the rest of us disappeared" explained her grievance; "Abby drew a line and forgot we're on the map" says it in her clipped voice. The officer's line now echoes Tess on P14 almost word for word. The panel 2 action ("hears Tess's challenge") was not drawable and is now the channel display.* (6 balloons)

### P17 — dialogue unchanged
- P1 — Inside the first tug: the pilot sees the flash in the forward glass and jerks the controls; a worn thruster dies, freight shifts and alarm lights strobe. A passenger grabs a handhold.
  - PILOT: That was across our bow!
  - PASSENGER: We're turning—
- P2 — Small. The pilot hauls at dead controls.
  - PILOT: I've lost thrust. I can't stop it.
- P3 — Large exterior: one tug drifts toward sharp industrial debris; a second tug veers the other way, out past the Fleet defensive line. Neither was hit by the burst. *(silent)*
- P4 — Gravefire's bridge. Tess at the helm, the remaining skiffs still on course in her viewport, the two separated tugs drifting away on her plot.
  - TESS: Both tugs are out. Gravefire can't leave the others.
  - TESS: Someone get to them.

*Unchanged dialogue; five balloons by design, plain under mortal danger. The second tug's veer moved into the large panel so the geography reads in one image.* (5 balloons)

### P18 — dialogue unchanged
- P1 — Broken Oath's command deck. Camera drones outside frame the ship's flattering broadside; through a side port, a drift-disabled tug hangs near debris, half hidden behind the big Shard ship. The officer turns to Pike.
  - OFFICER: Captain. The tug behind us lost its engines.
- P2 — Pike's face is lit by a monitor showing himself; the tug is small in the port behind him. The officer waits.
  - PIKE: How far?
  - OFFICER: Too far for them. Close enough for us if we turn now.
- P3 — Small. Pike's hand comes down on the feed switch. The crew brace, already moving.
  - PIKE: Then turn. Drop the camera feed.
  - OFFICER: We'll look terrible from that angle.
- P4 — Large exterior: Broken Oath swings stern-first into the exposed approach, ugly rather than heroic, the abandoned drones struggling to keep up.
  - PIKE: For once, I'm not asking how we look.

*Unchanged dialogue; it already works. "We'll look terrible from that angle" / "For once, I'm not asking how we look" is the turn. Panel 2 is staged as Pike watching himself while the tug sits behind him.* (6 balloons)

### P19
- P1 — Thunderbreak's bridge. Tactical watches the second tug drift past the screen on the plot; the junior escort officer is on the comm screen; Deka listens.
  - JUNIOR OFFICER: The second tug's drifting past the screen. They won't recover without a tow.
  - TACTICAL: Escort, you're assigned to the screen. Standing orders say hold.
- P2 — Inside the small Fleet escort: the junior officer looks through the canopy at the helpless tug crew's faces in their window.
  - JUNIOR OFFICER: I've read them.
- P3 — Small exterior: the escort banks out of formation. A gap opens between the remaining Fleet craft.
  - TACTICAL: Ma'am, they're turning.
- P4 — Large. Deka on her feet, waving off the weapons option on Tactical's console; outside, Thunderbreak's shields and broad repaired hull swing across the opening.
  - DEKA: I see it. Helm, cover the gap. No offensive fire.
  - TACTICAL: And the officer's departure?
  - DEKA: Record it accurately. Then help me bring them back.

*The junior officer's "I'm going after them" became FP's "I've read them.", said to standing orders. It is one line of open defiance with no speech. The dialogue mapping is fixed too: Tactical's line was assigned to the escort's cockpit. Deka's lines are kept; they are register evidence.* (7 balloons)

### P20
- P1 — Broken Oath crosses the hostile picket under fire; on deck the grappling crew work a tow connection toward the powerless tug.
  - OFFICER: We're across the picket. They can hit us here.
- P2 — Pike and his officer at a plain working window, watching the tow latch reach for the tug and the frightened faces inside it.
  - PIKE: Can we get a line aboard?
  - OFFICER: If they hold steady another ten seconds.
- P3 — Small. The ship strains under the load. The cook from the cake argument, now hauling on a tow line with the crew, looks back at the relief grain pallet.
  - COOK: We're too heavy with the grain.
  - PIKE: I know who it's for.
  - OFFICER: We can't keep both.
- P4 — Large. Pike gives the order. The relief grain pallet tumbles away into the dark as Broken Oath starts hauling the tug.
  - PIKE: Cut it loose.
- P5 — Inside the rescued tug: the crew brace as the tow line goes taut. Broken Oath's officer on their comm.
  - OFFICER: Line's holding. We've got them.

*Under fire, so plainer and shorter. The cook's "They loaded it for days" was unclear and is gone, and "Cut the pallet. Save the crew." (a slogan) became "Cut it loose.". "I know who it's for" now carries the cost.* (8 balloons)

### P21 — dialogue unchanged
- P1 — Inside the junior Fleet escort: the officer locks a tow line onto the second disabled tug; the tug's pilot on the comm.
  - JUNIOR OFFICER: Tow is secure. Are your people all aboard?
  - PILOT: All aboard. Please move us.
- P2 — Exterior: Gravefire guides the remaining skiffs through a heat-washed stretch of the crossing; its port radiator panels buckle. A Gravefire crewmate at the engineering board.
  - CREWMATE: Port radiator is buckling. The next heat pass could take cooling off-line.
- P3 — Small. Tess at Gravefire's helm, eyes on the slowest skiff; her crew already moving to the reserve controls.
  - TESS: Use the reserve. We're not leaving the last skiff in this.
- P4 — Thunderbreak's bridge: Deka and Tactical hold the shield across the gap as the escort tows its tug back through.
  - TACTICAL: Escort's coming back through the gap. We can still cover them.
  - DEKA: Hold it until they're clear.
- P5 — Wide exterior: the two rescues proceed separately; damaged Gravefire stays beside the remaining convoy, and Sunlash waits ahead. *(silent)*

*Unchanged dialogue; already plain and right under fire. The panel 4 action ("neither rescue is transformed into a preapproved maneuver") was not drawable and now just shows the hold.* (6 balloons)

### P22 — dialogue unchanged
- P1 — Sunlash takes in the last civilian skiff. In the cockpit Naomi waits for the head count, not celebrating; the co-pilot reports.
  - CO-PILOT: Last skiff is through.
  - NAOMI: And the two tugs?
- P2 — Exterior: the junior Fleet escort arrives with the second tug under Thunderbreak's stretched cover; separately, Broken Oath hauls the first tug toward Black Drift, no pallet on its rack. Tactical's voice comes over the channel.
  - TACTICAL: Fleet escort has one. Pike has the other.
- P3 — Gravefire clears the heat wash, port radiator scored. Tess on her bridge watches the last skiff pass the exit beacons; Naomi's voice on the channel.
  - NAOMI: Tess, come on. Don't make us tow you as well.
  - TESS: I heard that. My radiators heard it too.
- P4 — Large. The green window closes with every civilian clear; the crossing empties and the ships return to their separate stations.
  - NAOMI: Good. Then everybody gets to complain about something tomorrow.

*Unchanged dialogue. The danger is over, so the wit has earned its place: "Don't make us tow you as well" / "My radiators heard it too."* (6 balloons)

### P23
- P1 — The Relic Court review room. Dominion watches a precise recording of the junior escort's unauthorized turn; Selene stands at a separate station with the complete sequence.
  - DOMINION: That escort left a guarded position without authorization.
- P2 — Dominion freezes the footage on the gap. Selene does not look away from it.
  - SELENE: Yes. The gap was real.
  - DOMINION: If the next officer follows that example, who guards the rest?
- P3 — Selene runs the recording on past the breach: the tow, and Thunderbreak covering the gap.
  - SELENE: Deka covered it. The tug's crew came aboard.
  - DOMINION: The first fact doesn't vanish because you prefer the second.
  - SELENE: I don't prefer facts, Admiral. I enter them. Both.
- P4 — Dominion gives the order and leaves. Selene stays at the recording and turns it back to a rescued civilian's relieved face.
  - DOMINION: Keep the entire record. I want the officers heard before any finding.

*Selene now sounds like Selene: "I don't prefer facts, Admiral. I enter them." (FP, evidence first). Dominion's "The first fact doesn't vanish because you prefer the second" gives him real weight. "That's all I asked" is cut; Selene's silent last frame says it.* (7 balloons)

### P24
- P1 — Inside a safely arriving skiff, an adult passenger fumbles a seat buckle while staring at a comm display: battered Gravefire, and Tess working her bridge station.
  - PASSENGER: Is your ship supposed to look like that?
  - TESS: Not ideally. Is your buckle closed?
- P2 — The passenger yanks at the stuck buckle; on the display Tess mimes the short strap without looking up from her controls. The pilot settles into an ordinary landing approach.
  - PASSENGER: It's stuck.
  - TESS: Pull the short strap first. It's a terrible buckle.
- P3 — Gravefire's bridge. Tess looks at the scored radiator readout and opens a private channel to Billie.
  - TESS: Your shot scattered two loaded tugs.
  - BILLIE: I didn't hit anything.
  - TESS: You didn't have to.
- P4 — Split: Billie on Ashfang's command deck, Tess on Gravefire. Tess cuts the channel and turns back to her damaged ship.
  - BILLIE: They're home, aren't they?
  - TESS: Yes. Other people made sure of that.

*Protected fact: summary, visual priority and direction no longer say sisters or family. Tess's care is now an action, talking a stranger through a stuck buckle over comm (FP), rather than "the best kind I have left." FP's "You didn't have to." replaces the "few meters away" line.* (9 balloons)

- `summary` → Tess comforts a frightened adult survivor and confronts Billie directly; the strain between old friends and Billie's consequences emerge without a fresh tactical briefing.
- `pageLayout.visualPriority` → Story-first visual priority: Tess comforts a frightened adult survivor and confronts Billie directly; the strain between old friends and Billie's consequences emerge without a fresh tactical briefing.
- `directionInline` → Use an adult civilian aboard one of the continuing skiffs, frightened by the burst and distant hostile craft but not in a staged child's-harm tableau. Tess appears on an ordinary comm unit while commanding Gravefire through damage; she cannot physically be in the passenger skiff. The conversation remains ordinary rather than counseling theater. Then she contacts Billie on another channel, naming the concrete result of her shot rather than reopening the Issue 3 rupture between old friends.

### P25
- P1 — Ashfang's command deck. A Triarch emissary transmits a tactical packet of independent Shard crop domes near Tal Corvus; Billie's weapons crew recognize the farms.
  - EMISSARY: The farms survived. The people who own them will keep eating without our ships.
  - BILLIE: That's usually what farms are for.
- P2 — The emissary, detached and certain; Billie, arms folded.
  - EMISSARY: Burn the domes. They'll have to buy from the routes we control.
  - BILLIE: They're Shards.
- P3 — Small. The emissary doesn't blink. Billie's crewmate looks down at his console.
  - EMISSARY: So were the districts that refused inspection.
  - EMISSARY: Your fuel ends if you refuse.
  - BILLIE: Then it ends.
- P4 — Large. Billie herself clears the farm targets from her command display; beside them a plain fuel-allocation graphic goes dark. Her crew watch her make their lives harder.
  - CREWMATE: Captain, our next burn depends on that shipment.
  - BILLIE: I know. Clear the targets.

*"My people work those fields" became "They're Shards.", answered by FP's "So were the districts that refused inspection", a threat in the Triarch's decree register. The crewmate's silent look down carries it. Billie's last line ends on the order; the dark fuel graphic shows the cost.* (9 balloons)

### P26 — dialogue unchanged
- P1 — Auric's receiving dock. Families step out of varied civilian skiffs onto a working floor of movable heater banks. The child holds her mother's hand.
  - CHILD: Is this where we live?
  - MOTHER: It's where we sleep tonight.
- P2 — Just inside the heated freight hall, the Neighbor eyes the heap of bags; a local dockhand with a bedroll under each arm answers.
  - NEIGHBOR: Someone's going to complain about all these bags.
  - DOCKHAND: Someone already has. He left five minutes ago to find a bigger cart.
- P3 — The Mechanic and the dockhand fall into the same rhythm moving beds; the mother, holding her bag, finally relaxes.
  - MECHANIC: Now that's management I can support.
  - MOTHER: Where should we put our things?
  - DOCKHAND: Pick somewhere warm. We'll sort the rest in the morning.
- P4 — Large, wide hall: new families settle on the freight floor around conspicuously empty grain berths. In the foreground, without a word, the Neighbor sets a dented kettle on the Mechanic's bedroll. *(silent)*

*Unchanged dialogue. The actions now match who speaks in each panel; the child's line had been mapped to a panel where she wasn't speaking. Proposed addition, for the publisher's approval: the Neighbor silently returns the kettle in the last panel, paying off P01 and P13 with no line.* (7 balloons)

### P27 — dialogue unchanged
- P1 — Auric's working flight desk. Naomi comes in on aching legs; Halev pushes the only chair, an old fixed seat by the status counter, toward her.
  - HALEV: Sit down before you fall down.
  - NAOMI: I'm fine. The floor's just wrong.
  - HALEV: It hasn't moved in twenty years.
  - NAOMI: That's what I don't trust.
- P2 — Naomi reports, still standing; Halev reads the skiff manifest.
  - NAOMI: They're all in. Both tugs recovered. Pike had to lose the grain pallet.
  - HALEV: And the supply convoy still hasn't called.
- P3 — Halev and Naomi step into the crowded warm hall. The space kept for incoming relief cargo is now bedding; an unloading berth stands empty.
  - NAOMI: Tell me what you need first.
  - HALEV: Tomorrow morning, an honest count of what we've got.
  - NAOMI: I'll bring someone who can count. You take the chair.
- P4 — Large. A parent portions a small meal between two children. Naomi and Halev stand side by side and say nothing. *(silent)*

*Unchanged dialogue; it already works ("The floor's just wrong" / "That's what I don't trust"). Mapping only: the last panel is now silent, so the portioned meal lands without a line.* (9 balloons)

### P28 — dialogue unchanged
- P1 — Black Drift's civilian dock. Broken Oath brings in the rescued tug on a damaged tow, camera drones still trailing. A crowd, friends of the rescued crew among them, starts cheering. *(silent)*
- P2 — Pike steps out and lifts an arm toward the waiting drone; the old smile starts to form. *(silent)*
- P3 — Abby stands beside a dockhand wrestling a twisted tow connector. A rescued tug crewman struggles on the steep gangway. Pike's eyes are on him. *(silent)*
- P4 — Large. Pike lowers his arm and puts both hands on the tow connector beside the dockhand. The drone hangs awkwardly behind him. *(silent)*

*Unchanged; silent on purpose. Panel 3 now shows Pike's eyeline instead of "the people, not a speech, hold his gaze."* (0 balloons)

### P29 — dialogue unchanged
- P1 — A secure Shadow Warrens recording room. The Triarch emissary reports; the Fear Mask watches the unedited feed.
  - EMISSARY: They made the crossing. The missing crews came back.
- P2 — The full recording on the screens: Billie's warning shot, two panicked tugs, the Fleet escort breaking formation, the tugs recovered.
  - FEAR MASK: The shot is real. So is the break in the Fleet line.
  - EMISSARY: And so are the rescues.
- P3 — The Fear Mask points at the frame of the Fleet gap, before the rescues; technicians mark the edit on ordinary apparatus.
  - FEAR MASK: End the public sequence before them.
  - EMISSARY: People will think the convoy was abandoned.
- P4 — The cut footage is queued for release; the full original sits intact on its rack.
  - FEAR MASK: They'll see what happened. They won't see how it ended.

*Unchanged; already the register target ("They'll see what happened. They won't see how it ended.").* (6 balloons)

### P30 — dialogue unchanged
- P1 — Auric's heated freight hall. The mother guards a dented old tin and a too-heavy bag; her daughter copies the crossing's ships onto a blank scrap, Broken Oath among them. Naomi, still in her Verge flight jacket, crouches by them.
  - NAOMI: You carried that tin all the way from Tal Corvus?
- P2 — The mother turns the tin in her hands, half smiling; Naomi listens.
  - MOTHER: My husband's terrible biscuits. I kept telling him I'd throw them away. Never did.
  - NAOMI: Are they still terrible?
  - MOTHER: I wouldn't waste a good memory by tasting one.
- P3 — Small. The child holds up her drawing. The mother doesn't look at the bare wall.
  - CHILD: Can I put my ships on the wall?
  - MOTHER: Ask me in the morning, love.
- P4 — Naomi shoulders the heavy bag toward the family's makeshift sleeping space. The mother follows with the tin; the child keeps close with her drawing.
  - NAOMI: Come on. I'll take the bag.
  - CHILD: It's not very heavy.
  - NAOMI: That's what strong people always say.

*Unchanged; already works. "Ask me in the morning, love" carries the whole issue's uncertainty. The husband detail stays as written pending the publisher's mother/child identity decision.* (9 balloons)

### P31 — dialogue unchanged
- P1 — Black Drift: Pike's crowd and drones keep recording while the recovered tug rests on its damaged tow fittings. *(silent)*
- P2 — Thunderbreak: Fleet officers at a review table replay the escort's turn and Deka's shielding maneuver; no verdict on the table. *(silent)*
- P3 — Auric: dock workers stand at the grain pallet's empty unloading position, now covered in temporary bedding. *(silent)*
- P4 — Gravefire: Shard mechanics lay hands on the scored port radiator, sizing up repairs that can't happen tonight. *(silent)*
- P5 — Final close-up: the girl asleep beside a warm heater, her ship sketch nearby, while the mother sets an empty food container aside for tomorrow. *(silent)*

*Unchanged; silent on purpose.* (0 balloons)
