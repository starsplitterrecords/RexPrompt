# Rex Fleet Issue 5: punch-up proposal (OPS-0060, WR)

**Status: proposal for publisher approval (Option B). Nothing is compiled.** Base: origin/main `a0bc606f`. Machine-readable version: `rex-fleet-i05.json`.

1. **Pages.** Dialogue changes on 17 of 21 story pages. The other 4 are unchanged because they already work or are silent by design: P11, P15, P18 and P21. All 21 pages move to clean panel mode, with drawable actions and every line assigned to a panel. Talk pages carry 5–9 balloons; P07 (2), P11 (4), P17 (4) and P20 (3) are short by design, and P15 and P18 stay silent. Page count unchanged.
2. **Three best improvements.**
   - P12: the loader says "You heard a number. I swept it up." and "I had a cart, Jex. She had guns." in place of the argument about who sold Rusk the right to shoot.
   - P10: Billie says "I know. She put it right where I'd have to hit it." She never has to say she won't shoot Tess.
   - P16: Sera keeps the 28 crates on the record in two words: "As lost?" / "As owed."
3. **Protected facts and defects.** P10 defect fixed (the officer's anger and his line are now in the same panel). Deka alone commands Thunderbreak (P13); Venn does not appear in I5. Exactly 28 of 100 crates are destroyed and 72 arrive; Ashfang withdraws empty, still short of fuel; Gravefire's radiator damage stays visible; Abby withholds the shared tracks and does not command Billie.
4. **You decide.**
   - (a) P17 was silent. It now has four lines between the Luminara Boy and his mother (FP), and she joins the page cast. Keep the lines, or return the page to silence?
   - (b) The Ashfang officer on P06, P08 and P10 (and Abby's officer on P14) uses `@starsplit.officer`, whose shelf look is a Fleet duty officer in navy and gold. On Shard ships that draws the wrong uniform. Should they become generic Shard officers (no handle), the same way I4 handled the mother? Not changed here.
5. **Verified.** I applied the JSON to a scratch copy outside the repo and ran the real assembler. All 26 units assemble; every dialogue line on every story page starts with "Panel N —"; every proposed line appears verbatim; the units not listed here are byte-identical.

**Non-story protected-fact correction (listed separately; in `nonStoryCorrections`).**
- `RF_I05_EDITOR_ENDMATTER`: the vignette cast lists "Commodore Ella Venn", but Venn is not aboard or on the page anywhere in I5 (removed by the tribunal, I4–I6), and the letter never names her. Proposed: remove her from `charactersInline`. No copy changes.

**I4 P31 addendum (Venn arc, direction only).** Per continuity plan §V1, the "unresolved Fleet review" panel of I4's silent closing montage now shows Venn alone in a Fleet review cabin, watching the Tal Corvus footage, with a pencil on a paper repair estimate. No dialogue. She is added to P31's cast for her Keeper reference; the setting line and direction say she is not aboard Thunderbreak. The replacement unit is `operations/rex-fleet-punchup/i04/addendum-p31.json`; it supersedes P31 in `rex-fleet-i04.json`.

**For COS, outside WR page work.**
- `characters.json` still calls Abby and Tess sisters; it reaches the I5 cast and end matter (CAN B2).
- `RF_I05_P14` (aboard Scythe of Saville) carries `setting: RF_Thunderbreak_Command`. Setting continuity is suppressed on that page, so the Thunderbreak description doesn't reach the prompt today, but the reference is wrong.

## Pages

### P01
- P1 — Veil Market's lower cavern. A ration shutter jams half open over a crowded counter; the line folds forward. Jex stands at his broker rail beside it. A young market worker with a bandaged thumb heaves at the stuck shutter.
  - JEX: There's a second door at the east passage!
  - WORKER: East closed last night!
- P2 — Small. Jex is pinned against his own broker rail, wrist bent back, as hands reach past him for the shutter. At the crowd's edge, Naomi shoves forward.
  - NAOMI: Stop pushing! You're crushing the front row!
- P3 — Large. Naomi and two market workers brace their arms and push the crowd back, opening a lane. The young worker hauls Jex clear; Jex cradles his wrist against his coat.
  - NAOMI: You three. Two steps back. Make a lane.
  - JEX: My notice said east was open.
  - WORKER: Your notice is four hours old.

*Was silent. FP's crush gives the issue its theme in two lines: "My notice said east was open." / "Your notice is four hours old." Naomi speaks only in orders because the front row is being crushed (no quips in danger). The worker is added to the cast as a generic speaker.* (6 balloons)

- `charactersInline` → Jex Marrin @starsplit.jex.marrin; Captain Naomi Sol @starsplit.naomi.sol; Worker

### P02
- P1 — Auric's ops hall. Merchants and crews crowd the counters holding empty ration containers; clerks keep allocating what stock there is. A merchant confronts Halev.
  - MERCHANT: My shelves are empty, Governor. Where's the grain?
  - HALEV: Outside a closed window. A hundred crates of it.
- P2 — Halev and a dock crew lead at the plain manifest board: one hundred crates expected, none received. A small inset shows the relief freighter holding outside the expired window.
  - CREW: People are waiting at every berth.
  - HALEV: What's in the hall?
  - CREW: Tonight. Not tomorrow.
- P3 — Halev waves the existing crates toward the waiting berths, already walking with them. The merchant stays at the counter.
  - HALEV: Then feed tonight. Nobody counts that freighter until it docks.
  - HALEV: Send the complaints to me. I'll be on the berths.

*Four balloons became seven. "Tonight. Not tomorrow." says how short the stores are without a number. Halev's last line is his register: he takes the cost on himself and goes to the berths.* (7 balloons)

### P03
- P1 — Naomi arrives from the docks in Verge flight gear dusty from the Veil Market crush. Halev keeps working at the distribution counter; a merchant catches Naomi's arm.
  - MERCHANT: Can your escorts bring it in?
  - NAOMI: Not through a window that closed an hour ago.
- P2 — Small. Naomi lays the freighter's real position over an expired safe-window plot. Halev looks over her shoulder.
  - HALEV: Can anyone find another?
  - NAOMI: Jex has today's openings. I have yesterday's.
- P3 — Large. Naomi keys a practical comm terminal to call Jex while the crowd waits behind her for stock that isn't there. Halev stands at her side.
  - HALEV: He'll want paying.
  - HALEV: Tell him the pilots get the times. His invoice comes to me after the food does.

*Naomi's "He tracks the live openings" explained the plot; "Jex has today's openings. I have yesterday's." implies it. Halev's invoice line comes from FP and is his warmth: he takes the bill so the pilots don't pay.* (6 balloons)

### P04
- P1 — Jex's broker vault. Jex, wrist bandaged, sits over three time-dependent safe windows and a stack of fresh pilot reports. *(silent)*
- P2 — Naomi appears on the Auric comm screen (she is not in the vault). Jex angles the three windows toward the screen.
  - NAOMI: The old chart won't get my freighter home. I need today's window.
  - JEX: Three verified openings. They move when the shear does.
- P3 — Jex's hand rests on the release control between the already-published passage chart and the restricted live timing. He doesn't press it. Naomi watches him from the screen.
  - NAOMI: Who gets them?
  - JEX: Pilots who pay.
  - NAOMI: And the ship whose food is sitting outside?
  - JEX: They could have bought the update.
  - NAOMI: Nobody told them the old one was wrong.

*"Paying pilots. Until now." gave away P05's decision. FP's exchange keeps it open: Jex's price ends on "Nobody told them the old one was wrong", and his hand stays on the control. P1 is silent.* (7 balloons)

### P05
- P1 — The vault. The three restricted windows sit beside Jex's broker ledger; through the vault glass a ration line waits. Naomi on the comm screen.
  - JEX: Open this, and Billie reads it too.
  - NAOMI: Yes.
- P2 — Small. Jex moves the current openings and all future corrections to the public civilian band with one practical keystroke.
  - JEX: A window without its corrections is worse than none.
  - NAOMI: Then the corrections go out too.
  - JEX: Funny. You ask for more when it's free.
- P3 — Large split. Left: the relief freighter's pilot receives the usable update in a working cockpit. Right: on Ashfang, a Shard crew member reads the same public timing. *(silent)*

*Naomi's one-word "Yes." replaces the explaining "So can the captains trying to bring food in." Jex keeps the page's one dry line. The dual-use payoff is left to the silent split panel.* (5 balloons)

### P06
- P1 — Ashfang's command deck. A fuel gauge sits low and no Triarch tanker is on the plot. The officer, tired, shows Billie the reserve.
  - OFFICER: Enough to reach staging. Not enough to fight there and come back.
  - BILLIE: Then we don't fight there.
- P2 — Small. On the public band, a lone relief freighter's crossing time. Billie studies it. The officer waits.
  - OFFICER: Relief freighter. A hundred crates. Jex just published its window.
  - BILLIE: That's somebody's food.
  - OFFICER: Saville ordered a hold on civilian traffic.
- P3 — Large. Billie leans over the firing plot and marks the freighter's aft freight rack, well away from its bridge. The officer sets the intercept.
  - BILLIE: Take the aft rack. Keep fire off the bridge.

*The officer's "The Triarch tankers cut our fuel" explained I4; FP's "Enough to reach staging. Not enough to fight there and come back." shows it. Billie's "That's somebody's food." before the order is her restrained register: she knows, and orders it anyway.* (6 balloons)

### P07
- P1 — The civilian Verge relief freighter crosses inside its updated window, still short of Gravefire's protection. *(silent)*
- P2 — Small. Ashfang fires into the freighter's exposed aft cargo rack; one distinct group of freight containers tears away. The bridge is untouched. *(silent)*
- P3 — Large. In the freighter's cockpit the adult pilot fights the yoke to hold course as crates tumble into space behind the ship.
  - FREIGHTER PILOT: We're losing the rack! Stop firing! This is food!
  - FREIGHTER PILOT: Still under power. Still coming.

*The status report ("Aft rack's breached. Cargo is venting.") became FP's "This is food!", the line that makes the attack cost something. "Still under power" is kept.* (2 balloons)

### P08
- P1 — Ashfang's command deck. Crew watch the cargo cloud drift away on the screen with strained, uneasy faces; nobody cheers. The officer turns to Billie.
  - OFFICER: We didn't get any of it.
  - BILLIE: I can see that.
- P2 — Small. Billie keeps the freighter on the plot, Ashfang's low fuel reserve beside it.
  - OFFICER: The rest is still aboard.
  - BILLIE: Then stay on her. Leave her drive alone.
- P3 — Large exterior. Gravefire slides across Ashfang's next firing line, its scored port radiator turned toward Ashfang's guns. Inset: Billie's face on the command deck.
  - OFFICER: Gravefire. She's in our next shot.

*FP's "We didn't get any of it." / "I can see that." puts the waste on the page in six words. The rest is tightened; Billie's last look is silent.* (5 balloons)

### P09
- P1 — Exterior. Gravefire moves its scored port side between the damaged freighter and Ashfang. Inset: Tess at Gravefire's comm.
  - TESS: Break off, Billie. You've already hit them.
- P2 — Small. Gravefire's bridge: Tess and her crew watch the cooling reserve fall. Billie's face is on a small live comm display.
  - BILLIE: Move. My crew's on half rations.
  - TESS: So is mine.
  - BILLIE: You'll cook that radiator for a freighter?
- P3 — Large. Tess holds position, hand steady on the helm rail, eyes on Billie's comm image. The freighter stays tucked behind Gravefire; Ashfang's guns hold on Gravefire's hot side.
  - BILLIE: Would you fire on me?
  - TESS: I don't want to find out. Turn away.

*"So are the families waiting for it" didn't answer Billie's line. "So is mine." does, and it tells us Tess's crew is hungry too. "Would you fire on me?" and Tess's answer are kept, trimmed.* (6 balloons)

### P10
- P1 — Exterior: Ashfang's guns hold on Gravefire's scorched port side, the freighter behind it. Inset: on Ashfang's command deck, Billie and the officer at the firing station.
  - OFFICER: Her port side's barely holding.
  - BILLIE: I know. She put it right where I'd have to hit it.
- P2 — Ashfang's command deck. The officer slaps the empty-stores readout, angry; behind him other crew let out a breath. Billie gives the order without looking away from the screen.
  - OFFICER: One more pass and she breaks.
  - BILLIE: Break pursuit. We're leaving.
  - OFFICER: Our holds are still empty.
- P3 — Exterior. Ashfang turns away. The freighter limps on, its aft rack gone, tucked close against Gravefire. *(silent)*

*Defect fixed: the officer's anger and his line are now in the same panel (P2), and the withdrawal order comes before the turn. FP's "She put it right where I'd have to hit it" is the page's line; Billie never says she won't shoot Tess. She doesn't have to.* (5 balloons)

### P11 — dialogue unchanged
- P1 — Veil Market's service cavern at night. A guard raises a rag to wipe a worker-drawn chalk arrow beside an outdated official direction marker. Naomi steps in.
  - GUARD: I was told to clear the chalk.
- P2 — Small. Naomi checks the doors herself: the chalk arrow's door is open and serving rations; the official marker's door is shut. The guard watches.
  - NAOMI: That arrow leads to the open ration door.
  - GUARD: The old sign points west.
- P3 — Large. The guard turns the official marker to match the chalk arrow; waiting residents start to follow it.
  - NAOMI: West is locked. Move the sign.

*Unchanged dialogue; it already works ("West is locked. Move the sign."). Four balloons by design. Actions say who is in each frame.* (4 balloons)

### P12
- P1 — Jex's back room at night. Jex rewraps his injured wrist as an adult loader comes in, dust on his sleeves from the freight floor.
  - LOADER: Twenty-eight.
  - JEX: I heard.
  - LOADER: You heard a number. I swept it up.
- P2 — The argument goes on while, behind them, two workers chalk a corrected arrow for families on the passage wall.
  - LOADER: Rusk read your window same as the freighter did.
  - JEX: So did the escorts.
  - LOADER: You always have another side.
  - JEX: Usually three.
  - LOADER: I had a cart, Jex. She had guns.
- P3 — The loader stops at the door. Jex glances at Tali's unanswered route token, turns the private slate face down, and starts verifying the next update.
  - LOADER: Don't close it. My sister's still waiting.

*The old lines argued the case ("I didn't sell Rusk the right to shoot"). FP's loader carries it in short lines: "You heard a number. I swept it up." / "I had a cart, Jex. She had guns." Jex's answer is the slate turned face down and the next update. (The loader's sister is his own family, not Abby or Tess.)* (9 balloons)

### P13
- P1 — Thunderbreak's repaired bridge. Deka in the command chair; the officer reads the Admiralty order from his station.
  - OFFICER: Admiralty approved a defensive screen for the freight escort. No offensive release.
  - DEKA: More than I expected.
- P2 — Small. A tactical replay separates Ashfang's strike from Gravefire's block; Gravefire's port radiator shows as damaged. Deka and the officer study it.
  - DEKA: Banks is holding that line on half a cooling circuit.
  - OFFICER: Gravefire still shows Shard hostile.
- P3 — Large. Deka gives the order. Outside, a Fleet escort widens its defensive shield along the civilian freight lane beside Gravefire, keeping its own Fleet markings.
  - DEKA: Keep the designation. Give her civilian overlap and cover her exposed side.
  - OFFICER: If that reads as an alliance, the report comes back to you.
  - DEKA: It probably will.

*Four balloons became seven. Deka's dry "More than I expected." and "It probably will." (FP) show she knows the cost and covers Gravefire anyway. No Venn.* (7 balloons)

### P14
- P1 — Abby's Shard command vessel, Scythe of Saville. Abby reads Ashfang's combat record; her officer stands at her shoulder.
  - OFFICER: Rusk hit the food freighter. Banks stopped the next pass.
- P2 — Small. Abby cuts Ashfang's access to her captains' shared escort tracks at a plain console.
  - ABBY: Cut Ashfang off our shared escort tracks. Tell every captain why.
  - OFFICER: She'll say you left her blind.
  - ABBY: She wasn't blind when she fired.
- P3 — Abby's captains acknowledge one by one on small separate comm screens, some quickly, some slowly. On Abby's own console a call to Ashfang rings, unanswered.
  - OFFICER: Will you tell her yourself?
  - ABBY: I'm calling.

*"Then our captains won't be the ones guiding her" explained the sanction. "She wasn't blind when she fired." (FP) answers the objection in her plain register. The unanswered call to Billie from FP is drawn, not said.* (6 balloons)

### P15 — dialogue unchanged
- P1 — A freighter pilot passes a checked update to a dock contact, who holds it against an arrival she has just watched land. *(silent)*
- P2 — At Veil Market a loader rubs out one outdated chalk arrow and draws the corrected direction. *(silent)*
- P3 — At Tal Corvus a civilian courier hands the update to workers, who cross out an old arrow and guide a family toward a working crossing. *(silent)*

*Unchanged; silent on purpose.* (0 balloons)

### P16
- P1 — Auric's ops hall at night. Workers count the 72 delivered crates; Halev checks the manifest for a hundred, a torn aft-rack strap on the floor beside him. Sera stands with a slate.
  - HALEV: Seventy-two on the dock.
  - SERA: Write seventy-two. Put the twenty-eight under it.
  - HALEV: As lost?
  - SERA: As owed.
- P2 — The Luminara Boy tugs Halev's sleeve while adults divide what is actually there.
  - LUMINARA BOY: My mom walked to the depot twice yesterday. Does our block still get some?
  - HALEV: Some. Less than we said.
- P3 — Sera posts each block's real allotment, the twenty-eight listed as owed. Naomi zips her flight jacket on her way out to the next escort.
  - SERA: Post the real allotment by block. Nobody walks to an empty depot again.
  - NAOMI: The next freighter flies with me.

*"As lost?" / "As owed." carries Sera's decision to keep the 28 on the record. Halev's "Some. Less than we said." replaces "Not what we promised. We'll divide what's here." Naomi's line is shorter (she has no FP scene here).* (8 balloons)

### P17
- P1 — An Auric ration bay. A clerk carries cases from the 72-crate delivery onto the shelves; one district's shelf stays half empty. *(silent)*
- P2 — At the counter the Luminara Boy and his mother receive a smaller parcel than expected. Without asking, the boy slides part of it across to a resident holding an empty container. His mother reaches for it, then stops.
  - MOTHER: How much did you give away?
  - LUMINARA BOY: Not all of it. I kept the part you said was for breakfast.
- P3 — The resident tucks the food inside her coat. The mother puts an arm around the boy. Behind them Halev, carrying a crate, sees it and keeps working.
  - MOTHER: That's not enough for breakfast.
  - LUMINARA BOY: There's two of us.

*Was silent. FP's boy and mother give the page its warmth without a speech, and Halev still says nothing. This is the I1 Luminara mother (she has a son and lives in Auric), so her handle is correct and she joins the page cast. See decision (a).* (4 balloons)

- `charactersInline` → Governor Chris Halev @starsplit.halev; Luminara Boy @starsplit.luminara.boy; Luminara Mother @starsplit.luminara.mother; Resident

### P18 — dialogue unchanged
- P1 — A new relief freighter approaches a measured shear edge. Sunlash leads; Gravefire covers the freighter's aft quarter, its port radiator still scored. *(silent)*
- P2 — Small. A separate Fleet escort, on Deka's defensive-screen order, widens its shield so Gravefire need not overheat its injured side. *(silent)*
- P3 — Large. Sunlash shifts position to cover for Gravefire's reduced turning margin; the freighter stays inside the escorts' shared envelope. Each ship keeps its own faction markings. *(silent)*

*Unchanged; silent on purpose.* (0 balloons)

### P19
- P1 — Gravefire's bridge. The port-radiator warning glows. On the plot, the freighter's stern drifts toward the edge of the shield overlap. Tess sees it. *(silent)*
- P2 — Small. Tess keys the freighter channel rather than turning Gravefire hard.
  - TESS: Freighter Two, two degrees inward. Your stern's outside the overlap.
  - FREIGHTER PILOT: That's not the published course.
  - TESS: It's the course that exists right now.
- P3 — Large. The freighter corrects back inside the shared cover; Tess's crew go back to their stations without ceremony.
  - FREIGHTER PILOT: Correcting. Back inside.
  - TESS: Argue with me after you dock.

*Two balloons became five. FP's "It's the course that exists right now" is the issue's theme (live timing over yesterday's chart) in Tess's clipped register. P1 is silent.* (5 balloons)

### P20
- P1 — A Veil Market service corridor. An adult woman carrying a ration parcel comes back from the east door and calls to the families waiting by the wall.
  - WOMAN: The east ration door's open!
- P2 — An adult man points at the old western arrow while a dock hand chalks the corrected direction over it.
  - MAN: They sent us west an hour ago.
- P3 — The woman points down the corridor to the open doorway and walks on with her parcel; the families follow.
  - WOMAN: I just came from it. Don't trust yesterday's arrow.

*One line changed. "Dock crew changed the arrow. I came through east myself." explained what the art shows; FP's "Don't trust yesterday's arrow" says it in her voice.* (3 balloons)

### P21 — dialogue unchanged
- P1 — Shardfall's Arena Vault. The emissary lays a plain map before the Fear Mask, marking crossings where wiped route boards have reappeared.
  - EMISSARY: Patrols wiped two boards. The times turned up at five more crossings.
- P2 — Small. The Fear Mask studies small figures of pilots and dock crews passing the corrections hand to hand.
  - FEAR MASK: Who keeps correcting them?
  - EMISSARY: Pilots. Dock crews. People who used the route.
- P3 — Large. The Fear Mask gives the order; the emissary begins listing courier names.
  - FEAR MASK: Find the couriers. Give Trade the cargo lanes they depend on.

*Unchanged dialogue; it already works and hands Trade the lanes for I6.* (4 balloons)
