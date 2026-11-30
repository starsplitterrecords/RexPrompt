# Rex Fleet Issue 3: punch-up proposal before regeneration (OPS-0054, WR)

**Status: proposal for publisher approval (Option B). Nothing is compiled.** Base: origin/main `842cbeed`. Machine-readable version: `rex-fleet-i03.json`.

1. **Pages.** Full punch-up of all 27 pages to be regenerated (P01–P27). Each keeps its five panels and its plot. Every page moves to clean panel mode, with drawable actions that say who is present and every line assigned to a panel. Each page carries 6–9 balloons and at least one silent panel where subtext carries the beat. P28 gets only the Richard fix; P29 gets only panel actions naming who is present. P30, the cover, opening recap, cast, end matter and close are unchanged.
2. **Best lines.** P02 Richard: "Right now she's my people." P09 Paul: "That's not what I asked." / Richard: "I don't know." P25 Deka: "No, Commodore. You can't." P17 the Resident, defending the doctor: "He used his last medicine on my mother."
3. **Protected facts.**
   - P26 loses "She's your sister." P11 and P26 say best friends in the dialogue, summary, visual priority and direction. The cast page has no "sister": the shelf is already corrected.
   - Pages missing from the current art are written to draw clearly: the breathing emergency (P02), Tali warning Jex (P08) and the Triarch's demand for Richard (P09).
   - P15: Nemi Vale stays a 42-year-old adult.
   - P16: Pike plans the exchanger cut and sends the order; Billie authorizes it and orders Richard taken alive.
   - P28: Richard speaks from his Auric feed on a display and is never at the tribunal. P29: six named principals sit at the table, Naomi among them, and Billie (gone since P27) is not one of them.
   - Handoff to I4: Venn gives Deka no order, so the crossing is Deka's own choice, and the tribunal finding stands (I4 P04 "The finding stands. The ship stays yours."; P05 "Your predecessor treated limits as invitations.").
4. **You decide.**
   - (a) P17: the Resident from P01–P07 now defends Richard to the crowd, and a different resident finds the patch and accuses him. Keep the payoff, or return to the Resident as accuser?
   - (b) Three small new details from Full Performance. Keep them, or cut them?
     - P01: the Resident arrives with her elderly mother. Today's line has her parents away staying with her brother.
     - P06: Sera's count is exactly twenty-three heated rooms.
     - P11: Abby and Tess have been friends "since we were kids".
5. **Verified.** I applied the JSON to a scratch copy outside the repo and ran the real assembler (`tools/assemble_recipes.cjs`).
   - All 35 units assemble.
   - On P01–P29, every dialogue line starts with "Panel N —", and every proposed line appears verbatim.
   - The six unchanged units are byte-identical.
   - `tools/validate_rex_fleet.py` and `node tools/test_prompt_assembly.cjs` pass.

**Not changed, for COS.**
- **EDITOR_OPEN:** the recipe's caption 6 is already the correct, revised text. The art carries the old caption (QA), so it needs re-lettering, not a recipe change.
- **P28 direction:** it still reads "Tess family certainty". It refers to Billie, not Abby, and P28 was limited to the Richard fix, so it is left as is.
- **QA art defects that no recipe text fixes:** Richard has three different faces (P27–P29), Wallace drifts off model (P06), Keating has three faces, and Pike resembles Richard. The new actions describe Keating on P04, but none of these characters has a Keeper reference.
- **P13:** the caption "AURIC — AFTER FLEET'S WITHDRAWAL ORDER." is kept. QA found it missing from the art, and the page direction relies on it.

## Pages

### P01
- P1 — Wide: the Crown Ring's chandelier concourse turned shelter, refugee bedding along polished floors, small portable heaters. At one apartment door the Resident, a woman in once-fine Verge clothes, holds the arm of the Resident's elderly mother (white-haired, in a heavy green shawl). Through the open door, refugee bags sit on a dining table.
  - RESIDENT: That's my mother's table.
- P2 — Richard in the doorway with a placement key in his hand; Paul behind him, lifting their bag off the table.
  - RICHARD: The placement office gave us the key. We came in after midnight.
  - RESIDENT: And nobody opened the door to check?
- P3 — Paul steps out between the adults with the bag. Richard catches his arm; Paul is pale, his injury brace showing.
  - PAUL: We'll move.
  - RICHARD: You almost passed out walking here.
  - PAUL: I can sleep sitting up. I've had practice.
- P4 — Halev arrives with a clerk holding two allocation slips. Sera takes both slips out of Halev's hand before he can promise anything.
  - HALEV: Nobody's being put out today. I'll find another room.
  - SERA: You can ask. Those are different verbs.
- P5 — The two households on either side of one doorway: the elderly mother, short of breath, lowers herself onto a refugee's folded bedroll; Paul sets the bag down beside her and steps back. The Resident and Richard watch each other. *(silent)*

*The Resident's "My parents still live in that apartment" became one image line, "That's my mother's table." Sera's "different verbs" (FP) shows Halev can't promise a room without anyone saying so. Bringing the elderly mother into the doorway sets up P02, and Paul's "I've had practice" tells you about refugee life in one line.* (8 balloons)

### P02
- P1 — Night in the contested apartment, emergency lights only, breath visible. Both households share the one room: the Resident's elderly mother (white-haired, in a heavy green shawl) sits upright on the bed, struggling to breathe, the Resident beside her. Paul crouches at the dead wall heater.
  - PAUL: Dad. Heat's out.
  - RESIDENT: She was fine until the room went cold.
- P2 — Small. Richard kneels at the elderly mother's side and asks her, not her daughter. She nods.
  - RICHARD: May I listen to your breathing?
- P3 — Large. Richard opens his last field kit: only a few doses left in their foam slots. The Resident sees how few.
  - RESIDENT: Those are for your own people.
  - RICHARD: Right now she's my people. Help me sit her up.
- P4 — Small. Paul holds the lamp steady. Sera in the doorway with the building's one handheld heater.
  - SERA: Is it enough?
  - RICHARD: For tonight. She needs a warm room.
- P5 — The elderly mother breathes easier, wrapped in blankets, her daughter holding her hand. Richard closes the kit, almost empty now. *(silent)*

*Cut the history-taking Q&A. FP's "Right now she's my people" is the signature line. The near-empty kit in the last panel says what "That's all you have for your own people" used to explain. No quips while she can't breathe.* (7 balloons)

### P03
- P1 — Auric dock, departure glass. Venn's escort shuttle waits beyond it. Venn in uniform with a single travel case; Naomi, hair still damp, catches up with her.
  - NAOMI: You're going back to the people who took your ship.
  - VENN: They ordered me to appear.
- P2 — Naomi keeps pace. Venn stops.
  - NAOMI: You ignore orders when you think they're wrong. We've established that.
  - VENN: I gave the order. My crew shouldn't answer for it.
- P3 — Naomi turns Venn by the elbow toward the concourse behind them, where dock workers are trying to force a heater cart through a service door too narrow for it.
  - NAOMI: Not the window. Look at that.
- P4 — Small. The workers pry the side panel off the cart and try again. *(silent)*
- P5 — Large. Venn's hand lifts toward Naomi's arm, then drops. She walks up the shuttle ramp; Naomi stays at the glass, her reflection beside the shuttle.
  - VENN: I thought the rescue was the hard decision.
  - NAOMI: It was. It wasn't the last one.

*The heater cart (FP) shows Auric's cost, so Naomi no longer has to list it. "Come back with more than an explanation" is cut so that P30's "come back with something Auric can actually use" lands fresh. Venn's lines are restraint; her hand stopping short is the beat.* (7 balloons)

### P04
- P1 — Admiralty tribunal aboard Dawnward Horizon. Venn (silver-streaked bun) stands alone below the circular dais. Dominion sits at its center, with Keating (short dark hair touched with gray) and Kerr (cropped gray hair) on either side.
  - DOMINION: The convoy carried heat and medicine for thousands. You knew that when you turned Thunderbreak?
  - VENN: Yes.
- P2 — Keating puts up the evidence: the diverted freighter, Billie's attack at the Shatterwake exit, the damaged supply spine, the gap in Auric's delivered relief.
  - KEATING: And you refused the order to separate the Shard patients in Fleet custody.
  - VENN: I did.
- P3 — Dominion leans forward, unhurried.
  - DOMINION: You seem determined to answer the easy questions.
  - VENN: You've asked them twice.
- P4 — Kerr plays civilian testimony: rescued passengers, and a Shard caregiver holding a patient's hand. The missing-cargo display stays lit beside it. Dominion watches both. *(silent)*
- P5 — Venn, alone below the dais, the saved passengers on one side of her and the missing cargo on the other.
  - DOMINION: Then answer a hard one. The next time a damaged hull calls for help, what does a captain do?
  - VENN: I can tell you what I did. I can't tell you it would be safe every time.

*Both refusals are kept; each gets a one-word answer, following the house habit. Dominion's "easy questions" / "You've asked them twice" (FP) is the signature exchange. Venn's last line owns the cost without defending it. Keating is described in the action so she can't be drawn as a second Venn (QA).* (8 balloons)

### P05
- P1 — Improvised clinic in a Crown Ring apartment. Tess, coat off, adjusts a patient's pressure regulator. On the cots are patients from several Tal Corvus districts, with Auric locals among them; Richard is at the next cot.
  - TESS: Three districts. Why do they all look like they wintered in the same broken room?
  - RICHARD: Because they did. Same power system.
- P2 — Paul holds the official failure reports beside the clinic copies; the timestamps don't match.
  - PAUL: Officially, three separate equipment failures.
- P3 — Richard lays the original distribution orders across a district map: each cut follows a protest, and one quiet district stays lit.
  - RICHARD: Look at the dates. Protest, then cut. Protest, then cut.
- P4 — Tess stops working and looks at the dates. Paul starts to speak, then goes back to sorting.
  - TESS: I flew supply that month. They called it load management. We went home.
- P5 — Richard closes his field archive over the originals. A patient coughs and he turns back to work.
  - RICHARD: They changed the official copies twice. I kept the originals.
  - TESS: Then they'll come for them.
  - RICHARD: They've been coming since Tal Corvus.

*"Protest, then cut" makes the forensic case as rhythm, not explanation. Tess's "We went home" plants her complicity for P11 in seven words. Cut "You're saying someone chose which district went cold": the map shows it.* (8 balloons)

### P06
- P1 — Auric civic chamber. Beyond the glass, families sleep in the concourse. Halev at the head of the table; Sera with a district heat map; Wallace with a lease contract; Naomi standing.
  - HALEV: I want the next residential section opened.
  - SERA: It lost heat overnight. The heaters aren't holding.
- P2 — Wallace slides the lease contract across the table.
  - WALLACE: Owners will lease their empty apartments if we cover the deposits. They paid for rooms they can't use either.
  - NAOMI: Lease a thousand cold apartments and you get a thousand cold families.
- P3 — Sera puts her palm flat on the heat map between them.
  - SERA: Stop. You can both win later. I have twenty-three rooms we can heat safely, and more than a hundred people to move.
- P4 — Small. Halev at the glass, looking down at the concourse.
  - HALEV: Can we take power from freight?
  - WALLACE: For a night. Then the shipments stop.
- P5 — Large. Halev turns back to the table and decides. Wallace starts marking up the lease; Naomi takes a route sheet to dispatch; Sera is already counting doors.
  - HALEV: Twenty-three rooms. The people we can move safely go first. Everyone else gets the real count.
  - HALEV: If someone offers a room with no heat, we take it. We don't call it shelter.

*Sera owns the room with a number (FP's twenty-three), which turns the argument into a decision. Wallace is practical, not a straw man, and Naomi is the scene's one sharp tongue. Halev's "We don't call it shelter" is the signature line. The panel 5 visual priority is updated to match.* (9 balloons)

### P07
- P1 — Shared warming room: families packed around one improvised heater. The Luminara boy holds his hands to it; Paul crouches beside him.
  - BOY: Why is it colder in here than outside?
  - PAUL: Too many of us for one heater.
- P2 — The Resident helps the Resident's elderly mother (white-haired, in a heavy green shawl) sit up; the old woman wheezes. Richard kneels at her side.
  - RESIDENT: She's wheezing again. The medicine wore off.
  - RICHARD: Sit her up. Keep the blankets off her chest.
- P3 — The Luminara mother pulls her family's good quilted blanket off their bedroll and holds it out.
  - MOTHER: Here. Use ours.
  - RESIDENT: You don't even know us.
  - MOTHER: I know she needs it. You can introduce yourself after.
- P4 — The elderly mother laughs once, then coughs. Richard steadies her; Paul holds the lamp. *(silent)*
- P5 — The Resident shifts along the bench to make room for Richard. The two families sit shoulder to shoulder, not quite looking at each other.
  - RESIDENT: Doctor. There's room.

*FP's "You can introduce yourself after" carries the guarded generosity. The old woman's single laugh, drawn silent, is the turn. The Resident ends by offering room, the same thing she refused on P01, and no one says so.* (8 balloons)

### P08
- P1 — Veil Market, Jex's office. Three brokers push slates at him at once. A private channel blinks on his desk; he waves the brokers out and opens it. *(silent)*
- P2 — A distorted-glass call resolves into Tali at her safehouse. Behind her, packed bags and a family rolling up bedding.
  - TALI: Three strangers asked for your Auric crossing by name. None of them had a family aboard.
  - JEX: Maybe I'm famous.
  - TALI: You've sold secrets so long you think interest is admiration.
- P3 — Jex smiles. Tali doesn't.
  - TALI: You sold Billie a crossing time too.
- P4 — Small. Jex looks away from the screen.
  - JEX: I'll close the public entry once the ships in transit clear.
  - TALI: They're following the people who use it. Those people end up at my door.
- P5 — Large. Jex's hand hovers over the public-route control; a new plea from trapped families blinks beside it.
  - JEX: Your network stays off the board. I won't touch it.
  - TALI: Then keep that promise.

*This page is missing from the current art (QA). Tali's "You sold Billie a crossing time too" ties Jex's I1 complicity to I3 and gets no answer: he looks away. The promise stays word for word in substance, so P20's "You promised" lands.* (8 balloons)

### P09
- P1 — The clinic's screens cut to a masked broadcast: the three Triarch masks side by side. The Trade Mask at the center speaks; Raid and Fear stay silent.
  - TRADE MASK: Deliver Richard Secundo. Reject Fleet occupation of Auric. Trade resumes. Amnesty follows.
- P2 — Patients on the cots turn to look at Richard. Tess keeps working on a dressing and doesn't look up.
  - TESS: We know what they did to the districts that took their word.
- P3 — Paul leans against the wall, tired enough to look older than nineteen.
  - PAUL: If you went back, would they leave Auric alone?
  - RICHARD: They want the records. And me.
  - PAUL: That's not what I asked.
- P4 — Small. Richard, close.
  - RICHARD: I don't know.
- P5 — Richard kills the screen. In the dark glass, Paul's reflection is still watching him.
  - PAUL: You're thinking about it.
  - RICHARD: I don't believe them. I'm still thinking about it.

*This page is missing from the current art (QA). "That's not what I asked." / "I don't know." is the signature exchange. Paul is an adult who won't accept a dodge. Richard's last line holds both risks without listing them.* (8 balloons)

### P10
- P1 — Auric security lock. Through the outer glass, Abby's tiny shuttle; far beyond the defense line, Scythe holds station. Abby stands alone in the lock. Sera faces her through armored glass.
  - SERA: Your ships stay outside our defense line.
  - ABBY: They are.
- P2 — Abby lays her sidearm and knife in the lock tray, one at a time. Naomi, behind Sera, watches her hands. *(silent)*
- P3 — Halev and Naomi step up beside Sera at the glass.
  - NAOMI: Why are you here?
  - ABBY: Billie and Pike are gathering captains to take Richard. Some captains will shield your transports instead. More than you'd think.
- P4 — Small. Halev studies her.
  - HALEV: Why should we trust you?
  - ABBY: You shouldn't. Trust what you can check. Your traffic control. Your routes. Each captain agreeing on their own.
- P5 — Large. Halev opens the lock; Naomi steps in close beside Abby.
  - SERA: We don't hand Auric's defense to a Shard commander.
  - ABBY: Then don't. Run them through Naomi.
  - HALEV: Open it. Naomi stays with her.

*Abby's "You shouldn't. Trust what you can check." (FP) is plainness that persuades without commanding. "More than you'd think" sets up P23's "You said there could be more." The weapons beat is silent.* (9 balloons)

### P11
- P1 — Crowded clinic passage. Abby comes in and finds Tess dressing a civilian's arm wound.
  - ABBY: Come with me. I can't keep you safe here when they arrive.
- P2 — Tess doesn't stop working.
  - TESS: Nobody asked you to. I know where the doors are.
  - ABBY: I've been finding you since we were kids. Habit.
- P3 — Tess ties off the dressing, eyes on her hands.
  - TESS: I commanded a ship through those years. I heard about the shutoffs. I didn't look at who went cold.
  - ABBY: We didn't give those orders.
  - TESS: No. That's what I keep telling myself. It's wearing thin.
- P4 — Small. Abby sets her command token on the empty cot between them. *(silent)*
- P5 — Tess moves to the next patient. The token stays on the cot.
  - TESS: Help Naomi keep the transports clear. And stop asking me to come home while there are patients on the floor.

*Best friends, not sisters. "I've been finding you since we were kids" (FP, adapted) gives a shared childhood without family; it is a new detail. The token on the cot replaces "If you change your mind, I can find you." The summary, visual priority and direction are corrected.* (7 balloons)

### P12
- P1 — Tribunal recess alcove behind a translucent screen. Kerr hands Venn a slate with a prepared defense.
  - KERR: Say you protected Fleet's standing at Auric. It isn't even false.
- P2 — Venn reads it. Kerr waits.
  - VENN: It wasn't my reason.
  - KERR: You're allowed to be right for the wrong reason, Ella.
- P3 — Venn deletes the statement from the slate.
  - VENN: I'd have to claim a calculation I didn't have time to make.
- P4 — Kerr takes the empty slate back.
  - KERR: The written finding follows you for the rest of your career.
  - VENN: Then it should say what I did.
- P5 — Venn walks back toward the hearing with no notes. Kerr stays behind with the blank slate. *(silent)*

*Kerr's "right for the wrong reason, Ella" (FP) makes his counsel plausible and personal. Venn's refusal is two short lines and a delete. The empty slate at the end replaces "He's already taken Thunderbreak" and the rest of the restated stakes.* (6 balloons)

### P13
- P1 — Auric escort control. Lieutenant Deka on a comm screen from Thunderbreak's bridge; Naomi, Halev and Sera at the console.
  - CAPTION: AURIC — AFTER FLEET'S WITHDRAWAL ORDER.
  - DEKA: Admiralty orders, Captain. Thunderbreak withdraws beyond your defense boundary.
  - NAOMI: Whose orders? Venn's at a tribunal.
  - DEKA: Admiralty command. The Commodore's authority is suspended.
- P2 — Through the glass, Thunderbreak pulls back past Auric's boundary beacons.
  - DEKA: The medical-power detachment goes with the ship.
- P3 — Clinic level: Fleet technicians unplug a power feed and carry crates out. Sera watches a shelter level's lights drop.
  - SERA: Level six just went dark.
- P4 — Halev and Naomi at the console.
  - HALEV: Dominion can't want people cold.
  - NAOMI: I'll tell the people who are.
- P5 — Naomi's thumb over Venn's personal channel. She closes it without calling. *(silent)*

*Deka's procedural voice delivers the order. "Level six just went dark" is the material loss, said in five words. Halev's charity toward Dominion keeps him from being a villain, and Naomi's answer keeps the cost. "Can Venn stop this?" is cut because Naomi closing Venn's channel answers it.* (8 balloons)

### P14
- P1 — Auric archive booth, ordinary evidence infrastructure: a camera, a source-file reader, tamper indicators. Halev at the door; Richard by the chair.
  - HALEV: Broadcast from Auric and the Triarch knows exactly where you are.
  - RICHARD: They already know. They asked for me on air.
  - HALEV: I'd still like you alive long enough to see if it works.
- P2 — Sera at the console, Richard's conditions going into the record first.
  - SERA: Conditions first. On the record.
  - RICHARD: No Fleet custody. No testimony for Fleet troops in Auric. Every original attached, so anyone can check.
- P3 — Small. Tess stacks the original clinic copies and distribution orders beside the reader. *(silent)*
- P4 — Large. Paul looks at the empty second chair, then steps out of the camera's frame. Richard watches him go.
  - PAUL: I'm not sitting there.
  - RICHARD: Then you won't.
  - PAUL: Read the names.
- P5 — Sera activates the tamper-evident public feed; its live light comes on. Richard sits alone in front of the camera.
  - SERA: Live.

*Halev's warmth is in "I'd still like you alive." Richard's three conditions are kept in one balloon. Paul decides for himself in four words, and "Read the names" hands off to P15.* (9 balloons)

### P15
- P1 — Richard alone before the camera. Nemi Vale's adult clinical record and her district's power-supply log are on the reader beside him.
  - RICHARD: Nemi Vale. Forty-two. Her breathing equipment lost power the day after her district protested.
- P2 — Ors Dane's record beside the diverted-consignment order.
  - RICHARD: Ors Dane. The next delivery to his district had no antibiotics.
- P3 — Tal Corvus: a Shard engine crew stops work at a cracked screen to listen.
  - RICHARD: Sergeant Pell carried medicine into a sealed district. They called it theft. They executed him for it.
- P4 — Just outside the camera's frame, Paul reaches in and steadies the page shaking in his father's hand. Tess stands in the booth doorway with the next folder. Richard doesn't look at Paul. *(silent)*
- P5 — Anonymous hands copy the feed. A listener in Tal Corvus work layers at a terminal; another passes a data chip along. Richard is on the listener's screen.
  - RICHARD: These aren't outages. These are orders.
  - LISTENER: My sister lived in Dane's district. Send me everything.
  - ANOTHER LISTENER: Copy it before they cut it.

*Nemi Vale stays an adult of forty-two (QA). Each name gets one fact and no commentary. Paul steadying the page off camera (FP) is the silent signature, replacing "I remember these people."* (6 balloons)

### P16
- P1 — Broken Oath war room. Richard's testimony plays on a screen showing Sergeant Pell's record. Billie watches it without moving. Pike stands at a schematic of Auric's ring.
  - PIKE: He's getting better ratings than I do.
  - BILLIE: Some of our crews flew those districts.
- P2 — Pike enlarges the ring's heat exchanger; a marker shows a sleeper already in place beside it.
  - PIKE: My people cut the ring's heat exchanger. Leave a medic's patch beside it. Auric does the rest.
- P3 — Billie turns from the screen to face him.
  - BILLIE: Someone could die in that panic.
  - PIKE: If we move fast, nobody has to.
  - BILLIE: That's what you say when you haven't counted.
- P4 — Small. Billie puts one finger on the clinic on the schematic.
  - BILLIE: Away from the clinic. Secundo comes out breathing. He answers in front of everyone.
- P5 — Large. Pike sends the sabotage order from his console with a flick, smiling. Billie pulls the assault plan to her side of the table.
  - PIKE: And if he won't answer?
  - BILLIE: Then everyone sees what defying us costs.

*This is the sabotage order QA found missing from the art. It is now unmistakable who plans the cut (Pike, panel 2) and who authorizes it (Billie, panels 4–5). Pike's ratings line is his performer register and points at what is wrong. Billie's "haven't counted" is restrained menace aimed at her ally.* (9 balloons)

### P17
- P1 — Heat-exchange gallery. A hooded sleeper, face hidden, in the same dark Shard work rig as Pike's crews on P16, cuts an exchanger line with a hand torch and drops a medical patch by the hatch. *(silent)*
- P2 — Residential ring corridor: emergency lights snap on; residents pull their coats tight as their breath starts to show. *(silent)*
- P3 — Small. A heavyset resident in a once-fine coat holds up the patch at the damaged hatch.
  - ANOTHER RESIDENT: This was by the broken exchanger. It's the doctor's.
- P4 — Large. The crowd presses toward the clinic door. Richard spreads his arms in front of the patients' cots; Paul braces beside him. The Resident from the doorway pushes between the crowd and Richard.
  - REFUGEE: He's been treating your families!
  - RESIDENT: He used his last medicine on my mother.
  - RICHARD: Paul. Stay with me.
- P5 — Halev and a technician at the exchanger, tool marks lit by a hand lamp. Sera moves people back from the hatch.
  - HALEV: Cut by hand. Sabotage.
  - ANOTHER RESIDENT: So who did it?
  - HALEV: I don't know. Neither do you. A patch isn't a confession.

*The Resident from P01/P02 now defends Richard ("He used his last medicine on my mother."), paying off P02 inside the crowd scene. Paul's "She's carrying a child" is cut so no child is in danger. Halev's "A patch isn't a confession" (FP) is the signature line.* (7 balloons)

### P18
- P1 — Civic broadcast platform. A crowd pounds on the doors behind; Halev, Sera and Naomi argue at the console.
  - HALEV: Tell them the heat could fail and they'll rush the exits.
  - NAOMI: They're already rushing. Blind.
- P2 — Sera holds up the temperature map: a few rooms still warm, the luxury ring going cold.
  - SERA: The exchanger's gone. We tell them which rooms still have heat, and which doors are open.
- P3 — Halev, torn.
  - HALEV: And if the inner shelter can't hold them?
  - SERA: Then we say that too.
- P4 — Naomi reaches past Halev and hits the live switch in the middle of the argument. The live light comes on.
  - NAOMI: Give them a route instead of a rumor.
- P5 — The three face the camera together, still unpolished; Halev speaks.
  - HALEV: This is Halev. The luxury ring's heat is failing. Go to the inner shelter. Bring someone who needs help walking.

*"They're already rushing. Blind." and "Give them a route instead of a rumor" (FP) let Naomi go live without a speech about honesty. Halev's broadcast ends on a care arrangement, which is his register.* (7 balloons)

### P19
- P1 — Inner shelter gate. The Guard blocks a line of newly arrived refugees; Richard and Paul stand in it with their one bag.
  - GUARD: Registered residents first. That's the order.
  - PAUL: They moved us into this ring. Where do we go?
- P2 — Richard puts a hand on Paul's shoulder and turns them both away.
  - RICHARD: Keep your bag. We'll find a corner.
- P3 — Halev pushes through the crowd to the gate.
  - HALEV: Who authorized this?
  - GUARD: You did, Governor. Your emergency order.
- P4 — Small. Halev reads his own signature on the order slate, then hands it back.
  - HALEV: Then my order's wrong. Let them through. Write down that I corrected it.
- P5 — Large. Sera hands her berth tag to the next family in line. Mixed families go in, residents helping carry the injured; Halev and Sera stay outside the gate.
  - SERA: Berth twelve is my family's. Give it to the next family.
  - HALEV: Where will yours sleep?
  - SERA: Same as everyone else. In a shared room.

*"You did, Governor." turns the mistake on Halev in three words, and he corrects it in the open. Sera's sacrifice is plain and unromantic. "They shouldn't lose shelter because they arrived yesterday" is cut because the art shows it.* (9 balloons)

### P20
- P1 — Naomi on comm from Auric escort control. Her traffic picture shows hostile contacts lining the public corridor and civilian transports inbound.
  - NAOMI: Your public passage is being watched. The next transports fly straight into them.
- P2 — Jex's office: he brings up a second, private route network, many lit nodes, each one an inhabited safehouse.
  - NAOMI: Tell me there's another way in.
  - JEX: There is. I can't give you the map without giving someone my sister's front door.
- P3 — Small. Tali cuts into the call from her safehouse.
  - TALI: It's my front door. Ask me.
- P4 — Large. Split three ways: Naomi, Jex and Tali on their feeds, the private network between them.
  - TALI: You promised it would stay off the maps.
  - JEX: Once it's used, anyone watching can trace it back.
  - TALI: Then I warn the families and tell you when. This time I'm writing the invoice.
- P5 — Tali turns away to the families in her safehouse, who are already rolling up bedding. Jex keeps his hand off the send control.
  - JEX: I'll wait for your signal.

*"It's my front door. Ask me." (FP) gives Tali the decision, so the risk is hers to take. "This time I'm writing the invoice" turns Jex's own register against him. The visual priority is updated for the new panel 4.* (8 balloons)

### P21
- P1 — Tali's safehouse: families leave through a back hatch while Tali stands at the terminal.
  - TALI: They're moving. Open it.
- P2 — Jex's office: Jex sends the route authentication. Corridor anchors and safe-route beacons light up across his map, exposing the pattern. *(silent)*
- P3 — Civilian transports stream through the newly usable corridors toward Auric; Verge escorts swing out to cover their arrival. Naomi on comm.
  - NAOMI: First ships are through.
- P4 — Small. On Jex's display, hostile contacts converge on Tali's node. Tali, on the feed, holds the last access hatch open for one more family.
  - JEX: Tali, they're on you. Leave.
  - TALI: One family's still at the last access. Give me a minute.
  - JEX: You don't have one.
  - TALI: Then stop spending it on me.
- P5 — Large. Tali's link drops off Jex's display. No explosion, just an empty feed. Jex keeps his hand on the control. Naomi on the comm screen.
  - NAOMI: We lost the connection.
  - JEX: Not her. You haven't shown me that.
  - NAOMI: No. I haven't.

*The release is a silent panel. Tali's "Then stop spending it on me" (FP) is the signature line. Jex's refusal to call it a death keeps her fate open for I4–I12, and Naomi's "No. I haven't." agrees with him.* (9 balloons)

### P22
- P1 — Outside Auric: Billie's and Pike's ships approach while civilian transports and Verge escorts cross the exposed approaches.
  - PIKE: Their escorts went to the refugees. The service side's open.
- P2 — A compact Shard boarding craft separates from the assault formation toward a real maintenance access. Ashfang Marauder stays outside the ring. Billie, aboard, on comm.
  - BILLIE: Put me at the maintenance access. Secundo comes out alive. Tell the crews twice. Once doesn't seem to last.
- P3 — Small. Pike on Broken Oath's bridge directs suppressing fire at the escorts.
  - PIKE: We're losing our window.
  - BILLIE: Then make it count.
- P4 — Large. Inside the clinic the glass cracks under impact. Tess and Paul haul cots away from the windows; Richard moves a patient.
  - TESS: Away from the glass!
  - PAUL: Shard markings. They've come for Dad.
  - RICHARD: Patients first. We go with them.
- P5 — The boarding craft locks onto a service port. Billie and a small team enter the pressurized maintenance passage toward the clinic. *(silent)*

*Billie's "Once doesn't seem to last" (FP) blames Pike for the panic without a speech. The boarding route stays physical, and the last panel is silent.* (7 balloons)

### P23
- P1 — Auric escort control. Naomi's displays are full of evacuation craft. Abby on comm from her shuttle; Halev behind Naomi.
  - ABBY: Six captains left Billie's formation. They'll cover your transports.
  - NAOMI: You said there could be more.
  - ABBY: There could have been. Six said yes. The rest are deciding if they want to be called traitors tomorrow.
- P2 — Halev at the dock board, every berth lit.
  - HALEV: The shelter docks are full. We can't wait for Fleet.
- P3 — Naomi narrows the display to Auric's defense line.
  - NAOMI: Your six fly under our control. Inside this line. Civilians first. No pursuit.
  - ABBY: That's the deal I brought them.
- P4 — Small. Naomi marks the transports coming off Jex's routes.
  - NAOMI: Cover these.
- P5 — Large. Abby transmits Naomi's shield positions; six Shard ships peel off into them, between the transports and Pike's line.
  - ABBY: Send me their transponders. We'll put ourselves between them and Pike.

*"The rest are deciding if they want to be called traitors tomorrow" (FP) shows what defecting costs without a lecture on Shard culture. Naomi's terms come as a list of four short orders. Abby asks; she never commands.* (8 balloons)

### P24
- P1 — Verge escorts thread the luminous ring architecture. Naomi on comm.
  - NAOMI: Civilian Three, turn toward the gold strut. Your escort's coming across your bow.
- P2 — Abby's ships take fire meant for the refugee craft. A civilian pilot in the cockpit; Abby on comm.
  - PILOT: We can't outrun them!
  - ABBY: You don't have to. Hold your course. We're coming between you and the guns.
- P3 — Auric dock workers launch rescue skiffs by hand. *(silent)*
- P4 — Small. Thunderbreak holds beyond the boundary beacons.
  - NAOMI: Thunderbreak, if you can hear this, they're hitting unarmed transports.
- P5 — Large. Thunderbreak's bridge: Deka in the command chair, the Officer at her shoulder. On the main display a civilian transport tumbles toward fire.
  - OFFICER: Admiralty hasn't released us to cross.
  - DEKA: I can read the order. Put the civilian hulls on the main display.
  - OFFICER: That won't change what it says.
  - DEKA: No. It changes what we can honestly say we saw.

*Deka's "It changes what we can honestly say we saw" (FP) is procedural deadpan that already leans toward the crossing. Naomi asks for help outright. The hand-launched skiffs are silent. Everyone under fire speaks in orders.* (8 balloons)

### P25
- P1 — The tribunal: battle footage from Auric fills the displays. Dominion sets a restoration order on the table in front of Venn; Keating stands beside him.
  - DOMINION: Back a managed withdrawal and I restore your command. Secundo comes under Fleet protection.
  - VENN: You mean custody.
  - DOMINION: I mean a living witness.
- P2 — Venn doesn't touch the order.
  - VENN: He's a civilian. Auric hasn't given him up.
- P3 — Dominion takes the order back.
  - DOMINION: Then your suspension stands.
- P4 — Small. Venn's own unauthorized channel opens to Thunderbreak; Deka on the small screen.
  - DEKA: Commodore. We can see the transports being hit.
  - VENN: My suspension stands. I can't tell you where to take your ship.
  - DEKA: No, Commodore. You can't.
- P5 — Large. Thunderbreak's bridge: Deka turns to her crew; outside, the ship's armored flank swings across the boundary.
  - DEKA: Helm. Cross the boundary. Put us between the refugees and the guns.

*"You mean custody." / "I mean a living witness." (FP) is Dominion's polite menace. Venn repeats his own words back to Deka and gives no order. Deka's "No, Commodore. You can't." is the hinge: the crossing is hers, as I4 P04/P05 require. FP's "very good view" quip is cut because people are under fire.* (9 balloons)

### P26
- P1 — The service airlock opens into the clinic pressure corridor. Billie steps through, Shard boarders behind her at the docked craft. Tess stands at the corridor's narrowest point.
  - BILLIE: You're really going to stand there.
  - TESS: All day, if I have to.
- P2 — Behind Tess, Richard and Paul wheel patients through the far door.
  - BILLIE: Secundo. Then I'm gone.
  - TESS: He published. Taking him won't unpublish it.
- P3 — Small. Billie steps closer.
  - BILLIE: You chose Abby. You didn't even tell me.
  - TESS: I chose this corridor. The people at the other end can't walk.
- P4 — Large. They struggle at close range in the narrow passage, each fighting for the route to the clinic, not posing.
  - BILLIE: You were my family before these people knew your name.
  - TESS: You still are. That's why I'm the one standing here.
- P5 — The stressed pressure window cracks; Billie is hurt. The barrier starts to fail with both women exposed. *(silent)*

*"She's your sister." is gone (publisher: best friends). Billie's chosen-family line now comes from FP and is about Tess and Billie only. "I chose this corridor" (FP) and "That's why I'm the one standing here" carry the fight's meaning. The summary and direction are corrected.* (8 balloons)

### P27
- P1 — Clinic corridor breach. Richard and Paul press a dressing to Billie's wound; Tess clamps a seal over the ruptured pressure window.
  - BILLIE: Leave it, doctor. You'd be safer if I bled out.
  - RICHARD: Probably. Paul, press here.
  - PAUL: She came here for you.
  - RICHARD: I remember. Harder.
- P2 — Through the cracked window, Pike's ships turn away from Billie's distress beacon. Tess watches them go.
  - TESS: Pike's pulling out. He's not answering your signal.
- P3 — Abby comes down the corridor from a small escort shuttle docked at a safe service access.
  - ABBY: Pike's gone. Come with me.
- P4 — Abby holds out her hand to Billie.
  - BILLIE: You think carrying me out makes this all right?
  - ABBY: No. I want you alive for the part where you answer for it.
- P5 — Billie pulls away and drops into the boarding craft's emergency launch capsule. Richard and Tess shield the remaining patients; Paul still holds the bloody dressing. *(silent)*

*Richard's "I remember. Harder." (FP) is the medical ethic in three words. Billie's face at Pike's betrayal is left to the art, and she escapes in a silent panel. Paul is in panels 1 and 5, which QA found missing from the art.* (8 balloons)

### P28 — dialogue unchanged
- P1 — Incompatible ships hold amid debris. *(silent)*
- P2 — Locals and refugees carry wounded together. *(silent)*
- P3 — Dain and Halev reopen shared shelter.
  - SERA: The damaged ring is holding pressure. We've got people sealing the smaller breaches.
  - HALEV: How many families can stay in the heated sections tonight?
  - SERA: Enough to keep moving people out of the exposed rooms. We'll need more space tomorrow.
- P4 — Abby watches Tess remain at the clinic.
  - NAOMI: The transports got through because Abby's ships took the first hits.
  - ABBY: Tess, can you leave the clinic now?
  - TESS: Not while we've still got patients coming in.
- P5 — Admiralty tribunal: Kerr reads the finding and Venn hears it standing. Behind her a wall display carries Richard's testimony feed from Auric; Richard appears only on that display, speaking from Auric, not in the room.
  - RICHARD: The Tal Corvus records have been copied beyond Auric. They can't quietly erase them now.
  - KERR: The tribunal's finding is removal from command. The order is effective immediately.
  - VENN: Then the Admiralty can put my reasons beside its decision.

*Richard fix only. Panel 5 had Richard seated at the Admiralty tribunal (QA). He stays out of Fleet custody, so his line now comes from his Auric testimony feed on a display behind Venn. Lines and panel mapping unchanged; this is a single-panel art repair. The direction's "Tess family certainty" refers to Billie, not Abby, and is left as instructed.* (9 balloons)

### P29 — dialogue unchanged
- P1 — Auric civic chamber reconvenes. Six principals sit at one table: Halev, Sera, Naomi, Abby, Tess and Richard; residents and refugees are seated behind them. *(silent)*
- P2 — Sera enters the shelter guarantee.
  - SERA: Shelter can't stop at tonight. People need permission to live here, not just wait for another departure.
- P3 — Halev offers residency; Naomi strikes permanent Fleet authority from the draft.
  - HALEV: We'll offer residency to the Tal Corvus families who want it. Auric will have to fund the housing and repairs.
  - NAOMI: Our defense agreement can't give Fleet permanent authority over Auric. We just saw what their orders cost us.
- P4 — Around the table, Abby, Richard and Tess each speak to the terms; Naomi answers Tess. All four are visible as they speak.
  - ABBY: And no Shard captain can claim a family because they once lived under our protection.
  - RICHARD: Witnesses who came here seeking safety stay under Auric's protection. No forced return.
  - TESS: What do we do when another attack comes?
  - NAOMI: Auric calls the escorts and the captains who agreed to defend civilians. We respond together, with Auric in charge of its own station.
- P5 — Jex's office: Jex receives TALI STATUS UNKNOWN; Halev on a comm screen.
  - JEX: Tali's safehouse is empty. The channel is still dead.
  - HALEV: Do you know if she got out?
  - JEX: No. And I won't call her dead because a signal went missing.

*Protected facts only. The panel actions now name who is present and speaking. Naomi owns her two lines, and the table is limited to the six principals so Billie (gone since P27) is not drawn; QA found Billie seated and Naomi missing, with three balloon tails on the wrong speaker. Dialogue unchanged.* (10 balloons)
