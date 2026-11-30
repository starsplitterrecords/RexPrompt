# Rex Fleet Issue 12: punch-up proposal (OPS-0060, WR)

**Status: proposal for publisher approval (Option B). Nothing is compiled.** Base: origin/main `a0bc606f`. Machine-readable version: `rex-fleet-i12.json`.

1. **Pages.** Dialogue changes on 10 of 21 story pages: P02, P03, P04, P08, P10, P14, P16, P17, P18 and P20. The other 11 are unchanged. P01, P05, P07, P11, P12 and P15 already work; P06, P09, P13, P19 and P21 are silent on purpose. All 21 pages move to clean panel mode, with drawable actions and every line assigned to a panel. Talk pages carry 6–9 balloons, with these exceptions:
   - P07 keeps 10 short balloons across six panels.
   - P10 (5), P16 (4) and P17 (5) are lean on purpose.
   - P11 and P12 are unchanged at 3 each.
2. **Three best improvements.**
   - P03: Dominion says "That's a schedule, not a chain of command." and Abby answers "Yes."
   - P20: Venn says "It was easier.", Naomi says "For you.", and Venn answers "Yes. I'm sorry."
   - P18: The child asks "Do they always come back?" and Tess answers "She's right there. I can see her."
3. **Venn arc and protected facts.**
   - Venn is Fleet's negotiator at the table (P01–P08). On Thunderbreak she calls the shared mark and Deka commands the ship (P10, P20).
   - These facts are kept: the 0600 clock; the financier unknown (P02's new "That's the page I don't have."); Mercy of Dawn (P05); Billie outside with her coin (P06, P15); every Accord term and the 30-day, Auric-only trial (P07, unchanged); Raid waits; Jex still charges; Tali's channel dead (P17).
   - The threads handed to season two stay open: Tali, the financier, the Deka finding, and Billie outside the Accord.
4. **You decide.**
   - (a) P18 adds FP's "Do they always come back?", a plain question that touches Abby's and Tali's absences without naming them. Keep it or cut it?
   - (b) The cast page (below): add Deka?
   - (c) The recap page (below): two captions corrected; other captions flagged.
5. **Verified.** I applied this JSON to a scratch copy outside the repo and ran the real assembler (`tools/assemble_recipes.cjs`).
   - All 25 units assemble.
   - On all 21 story pages, every dialogue line (99) starts with "Panel N —" and appears verbatim in its proposed panel.
   - The four non-story units are byte-identical to the current recipes.
   - `tools/validate_rex_fleet.py` passes and `node tools/test_prompt_assembly.cjs` passes, both on the scratch copy, with and without the cast and recap proposals applied.

**Defects fixed in this pass.**
- P04, P08, P11 and P12: the authored "Panel 4" notes pointed at panels that don't exist. Every line is now mapped.
- P01: the subtext was keyed by speaker. Every line now sits in reading order.
- P07: the cargo-priority line is Sera's in both the action and the dialogue.
- P18: the speaker is "Child" (handle `child`), and the duplicate "Kid" cast entry is gone.
- P06 (found in this pass): the page draws Billie but its cast was empty. She is added.

## For the publisher: non-story units (separate decisions, not applied with the pages)

**(b) RF_I12_CAST: add Lieutenant Erin Deka** (plan B4.1). FLEET becomes Commodore Ella Venn; Lieutenant Erin Deka; Jia Morgan. The headshot count goes from 11 to 12 in the summary and panel plan, and a DISPLAY label goes after Venn's. The exact field values are in `nonStoryProposals`.

**(c) RF_I12_EDITOR_OPEN: corrected recap.** Under the new arc the current captions are wrong twice: Deka gives the order, and Naomi's escorts broke lock first (I11 P17, P19). The proposal changes two captions:

| Current | Proposed |
|---|---|
| Ella Venn dropped her targeting. | Naomi's escorts dropped their targeting. |
| Naomi followed. | Thunderbreak followed. |

Every other caption is untouched, so "Tess followed." and "Shard captains began lowering their weapons." still follow in order.

**Seen on the same page, not changed (your call).** "Then the impossible ships came back." and "the Mirror Star collapsed." do not match I11. There the echoes are sensor returns, "not solid supernatural duplicates" (I11 P12), and no I11 page names a Mirror Star. The I11 cover summary also says "impossible Rift duplicates". Should these be aligned too?

## For COS, outside WR page work
- RF_I12_CAST lists Pike and Tali. Pike appears on no I12 page, and Tali appears only as the token on Jex's slate. Not changed.
- There is no RF_I12_EDITOR_ENDMATTER unit. I12 ends with EDITOR_CLOSE, as the validator expects.

## Pages

### P01 — dialogue unchanged
- P1 — The Relic Court. The ceasefire clock on the wall, the live Auric Gate traffic feed beside it. Dominion at the head of the Fleet side, Venn seated beside him as Fleet's negotiator; Halev opposite. Dominion states the deadline.
  - DOMINION: The ceasefire expires at 0600.
- P2 — Halev glances from the clock to the traffic feed.
  - HALEV: My people won't stop using the Gate because that clock runs down.
- P3 — Venn, hands folded on the draft, doesn't look at the clock.
  - VENN: And the first ship caught between orders will belong to neither side.
- P4 — Dominion, Halev and Venn around the table; Venn makes him say what the meeting is for.
  - DOMINION: My officers need to know whether to hold fire at dawn.
  - HALEV: I'd prefer they knew before another freighter arrived.
  - VENN: Then put an extension on the table. We can fight over who controls it afterward.

*Unchanged dialogue. Fixes the speaker-keyed panel notes (each speaker had been given a fixed panel); every line now sits in reading order. Venn is placed at the table as Fleet's negotiator.* (6 balloons)

### P02
- P1 — Jex arrives late enough to interrupt the formal opening and slides physical ledger copies down the court table past Halev.
  - JEX: Before anybody decides anything—page fourteen.
- P2 — Jex opens Dominion's copy to page fourteen himself, leaning over the Admiral's shoulder.
  - DOMINION: What am I looking at?
  - JEX: Same account tree. Reserve buys, the man who stabbed me, Shatterforge vent relays.
- P3 — Small. The transaction tree lies beside Abby's sabotage packet; its root line ends in a blank.
  - DOMINION: Whose account?
  - JEX: That's the page I don't have.
- P4 — Large. Halev holds up his copy while Jex keeps dealing them out around the table.
  - HALEV: Copies?
  - JEX: Enough that killing me would waste everyone's morning.

*Adds "Whose account?" / "That's the page I don't have.", which keeps the financier unknown (protected) in Jex's deadpan rather than in a caveat. The rest is unchanged.* (7 balloons)

### P03
- P1 — Dominion taps the mixed-escort clause on the draft, across the table from Abby; Tess sits beside her.
  - DOMINION: You want Shard ships inside Fleet beacon control.
- P2 — Abby pulls up the Gate replay: her ships physically inside Fleet shield geometry.
  - ABBY: My ships were inside your shields at the Gate.
  - DOMINION: During a battle. I could see where your guns were pointed.
  - ABBY: You were watching me. I was watching Pike.
- P3 — Dominion leans back; Tess answers before Abby can.
  - DOMINION: And when your seven captains disagree with you?
  - TESS: They made their own choice at the Gate. Abby didn't make them cross.
  - ABBY: They can refuse me too. I'm not asking you to pretend otherwise.
- P4 — Dominion looks at the clause again. Abby doesn't fill the silence.
  - DOMINION: That's a schedule, not a chain of command.
  - ABBY: Yes.

*Cut "We both knew what could happen." (explains). Added FP's close: "That's a schedule, not a chain of command." / "Yes." Abby's one word is the signature beat.* (9 balloons)

### P04
- P1 — Halev and Venn negotiate the closure clause across the table. Behind them Billie walks in uninvited and takes a draft from an aide.
  - HALEV: If Verge crews fly the route, Verge gets a say before somebody closes it.
  - VENN: They do. I'm not asking Auric to hand its doors to Fleet.
- P2 — Small. Billie, standing, already flipping to page three.
  - BILLIE: Then who's reading the timing marks?
- P3 — Large. Halev gestures to an empty chair; Billie ignores it and puts her finger on the line on page three. Halev and Venn look at the line, not at her.
  - HALEV: There's a chair.
  - BILLIE: Page three. 'Fleet timing authority.'
  - BILLIE: You left that for your officers to interpret.

*"What are you seeing?" became Halev's "There's a chair." (warmth, an arrangement), which Billie ignores. That sets up P06, where she never sits. Fixes the authored Panel 2/3/4 notes on a three-panel page.* (6 balloons)

### P05 — dialogue unchanged
- P1 — Billie taps the three Fleet-controlled terms on the draft one by one.
  - BILLIE: Fleet clock. Fleet beacons. Fleet decides who's late.
- P2 — Abby backs the objection; Tess, beside her, names Mercy of Dawn.
  - ABBY: My captains could follow every mark and still have Fleet call us late.
  - TESS: Mercy of Dawn happened without it.
- P3 — Billie doesn't defend herself.
  - BILLIE: Never said it didn't.
- P4 — Small. Venn points to the one Gate clock; Naomi answers across the table.
  - VENN: The Gate still needs one clock.
  - NAOMI: One clock. Not one owner.
- P5 — Large. Halev orders shared timing into the draft; Naomi reaches across and rewrites 'Fleet timing authority' as 'shared timing' while Dominion makes her define it.
  - HALEV: Then write shared timing.
  - DOMINION: How?
  - NAOMI: Two parties publish the mark. Same for a closure.

*Unchanged dialogue; it already works ("One clock. Not one owner."; "Never said it didn't."). Mapping only.* (9 balloons)

### P06 — silent, unchanged
- P1 — Billie drops a Shard coin on the draft to hold down page three while the clerk makes the change. *(silent)*
- P2 — Billie stays standing beside the empty chair. *(silent)*
- P3 — The coin stays on the page through the next round of edits. *(silent)*

*Unchanged; silent on purpose. Billie is added to the cast (the page draws her but listed nobody).* (0 balloons)

- `charactersInline` → Billie Rusk

### P07 — dialogue unchanged
- P1 — The Accord is written live on a shared projected draft; Selene, Venn, Naomi, Halev, Sera, Dominion and Abby work around the table, sleeves up, not ceremonial. *(silent)*
- P2 — Venn reads the weapons clause aloud; Naomi catches the loophole and edits it on the draft.
  - VENN: Published windows. Mixed escorts. Weapons cold inside the civilian perimeter.
  - NAOMI: 'Unless fired on' comes out.
  - VENN: Agreed. No first fire.
- P3 — Sera adds the civilian-cargo priority clause.
  - SERA: Civilian cargo moves before military repositioning.
- P4 — Dominion tests emergency closure; Halev answers with the two-party mechanism and Naomi adds the measured Gate-failure exception, shown separately on the draft.
  - DOMINION: Who closes the Gate?
  - HALEV: Two parties.
  - NAOMI: Unless the Gate itself is failing.
- P5 — Selene adds the shared-log clause.
  - SELENE: And everyone gets the same raw logs. Keep your own interpretation.
- P6 — Dominion enters the trial limit on the draft by hand. Abby reads it over his shoulder.
  - DOMINION: Thirty days. Auric Gate.
  - ABBY: Long enough to find out if this works.

*Unchanged dialogue (ten short balloons across six panels). Fixes the defect: the cargo-priority line is now Sera's in both action and dialogue, matching the direction.* (10 balloons)

### P08
- P1 — After the room breaks into clerks and signatures, Venn and Abby meet at the edge of the table over the final thirty-day line.
  - VENN: Thirty days.
  - ABBY: I thought you'd refuse to put my captains on the same schedule as yours.
  - VENN: I thought you'd demand a permanent place at the Gate.
- P2 — Neither offers a hand.
  - VENN: I still don't know whether I can trust all seven of them.
  - ABBY: Neither do I. I know which seven held their places when it mattered.
- P3 — They step apart toward their own people.
  - VENN: If one of them breaks the agreement, I won't have time to call you before I act.
  - ABBY: Then don't. Just make sure you know which ship you're aiming at.

*One cut: "Neither of us got what we came in asking for." (it explains the two lines before it). The rest stays. Fixes the authored Panel 3/4 notes on a three-panel page.* (7 balloons)

### P09 — silent, unchanged
- P1 — Dusk at Auric Gate. *(silent)*
- P2 — Small. New shared-timing markers replace the old Fleet-only labels on the control displays. *(silent)*
- P3 — Large. Verge, Fleet and Abby-aligned Shard crews stand at the launch board together, awkwardly sharing one countdown. *(silent)*

*Unchanged; silent on purpose.* (0 balloons)

### P10
- P1 — Thunderbreak command. The first Accord convoy waits on the board. Venn at the coordination station calls the countdown; Deka in the command chair.
  - VENN: Green One, shared mark in ten.
- P2 — Split: Naomi in Sunlash and Abby on Scythe, each checking the same mark on her own instruments.
  - NAOMI: Verge confirms.
  - ABBY: Shard escort confirms.
- P3 — Small. Three displays that look nothing alike show the same measured window. *(silent)*
- P4 — Large. The convoy crosses after all three confirmations show. Deka turns to her helm.
  - VENN: Mark.
  - DEKA: The lane's ours to cover.

*Venn-arc change: Venn keeps the shared mark (a cross-faction call) and Deka takes the ship's part with "The lane's ours to cover." (from FP). Panel 3 is now silent, so the agreement of the instruments is shown, not said.* (5 balloons)

- `charactersInline` → Commodore Ella Venn, Captain Naomi Sol, Abby Saville, Lieutenant Erin Deka
- `directionInline` → Make the distinction explicit visually: authority is shared, physics is not negotiated. Fleet, Verge and Shard crews can use different interfaces and procedures while measuring the same transit condition. Venn calls the shared mark from Thunderbreak's coordination station; Deka commands the ship.

### P11 — dialogue unchanged
- P1 — Sunlash's cockpit. On Naomi's display one Verge escort drifts too close to its Shard partner.
  - NAOMI: Blue Two, don't bunch up just because we have company.
- P2 — Naomi on comm; the Blue Two pilot answers, embarrassed.
  - PILOT: Trying to be friendly.
  - NAOMI: Try flying.
- P3 — The two ships ease apart to a workable distance. *(silent)*

*Unchanged dialogue; it already works ("Try flying."). Fixes the authored Panel 2/3/4 notes on a three-panel page; the last panel is silent.* (3 balloons)

### P12 — dialogue unchanged
- P1 — Gravefire's bridge. Tess watches a Shard escort slip behind the shared mark; its young pilot on her comm.
  - TESS: Same mark. Keep your own spacing.
  - SHARD PILOT: Fleet's early.
- P2 — Tess checks the mark against Gravefire's own clock.
  - TESS: No. You're late.
- P3 — The escort's clock resets; the formation moves on and Tess turns to the next ship. *(silent)*

*Unchanged dialogue; it already works ("No. You're late."). Fixes the authored Panel 2/3/4 notes on a three-panel page.* (3 balloons)

### P13 — silent, unchanged
- P1 — The First Accord Convoy passes through the measured Gate window under mixed escort. *(silent)*
- P2 — Civilian cargo goes ahead; military repositioning ships wait their turn. *(silent)*
- P3 — Small. The escorts stay different: different hulls, markings and habits. *(silent)*
- P4 — Large. The route works; the escorts stay separate. *(silent)*

*Unchanged; silent on purpose.* (0 balloons)

### P14
- P1 — The mostly empty Arena Vault. The Trade, Fear and Raid Masks at their places; the emissary standing. *(silent)*
- P2 — Trade studies the one-Gate cargo bottleneck; Fear watches the thirty-day trial clock.
  - TRADE MASK: One Gate. Every shipment still needs someone to book passage.
  - FEAR MASK: Thirty days on copied clocks. Copies can disagree.
- P3 — The emissary points to Saville's escorts on the feed.
  - EMISSARY: Saville's ships are escorting freighters right now. We could stop them.
  - TRADE MASK: And lose the customers we still have? Not yet.
- P4 — The Raid Mask holds its ships beyond the approach.
  - RAID MASK: Hold our ships outside the approach. Let them make it valuable.

*Fear's line comes from FP and is now clinical rather than explained. Raid's "Let them make it valuable" is patience with a threat inside it. Trade and the emissary are unchanged.* (5 balloons)

### P15 — dialogue unchanged
- P1 — Ashfang's command deck. Billie watches the shared convoy cross from outside the Accord formation. *(silent)*
- P2 — Her officer, beside her, notes the change to the document and asks.
  - OFFICER: They changed the timing clause.
  - BILLIE: Fleet doesn't own the clock anymore. Abby got that much.
  - OFFICER: So why aren't we joining the escort?
- P3 — Billie doesn't look away from the convoy.
  - BILLIE: I took these ships out to fight Fleet. My crews didn't sign up to escort it home.
- P4 — The officer tries once more. Billie checks Ashfang's fuel count and keeps the ship outside the formation, guns off the lane.
  - OFFICER: Some of them watched you save that skiff.
  - BILLIE: They can ask me about it when we're alone. Keep us outside the formation.

*Unchanged dialogue; it already works ("They can ask me about it when we're alone."). Mapping only. The fuel-count check (FP) picks up her I4 fuel loss without a word.* (6 balloons)

### P16
- P1 — Selene works alone at an ordinary analysis desk, Fleet, Verge and Shard after-action files open side by side.
  - SELENE: Three accounts. One crossing.
- P2 — The three annotations disagree about who led and why; the raw Gate-exit timestamps and tracks line up.
  - SELENE: Fleet says restraint. Verge says navigation. Shards say their captains.
- P3 — Selene tags each disagreement instead of rewriting it into one account. *(silent)*
- P4 — A display locks the shared telemetry, each source report still attached to its provenance.
  - DISPLAY: GATE EXIT — 04:18:22 / FLEET · VERGE · SHARD
  - SELENE: Keep the disagreements. Lock the telemetry.
- P5 — Selene closes the working file with the unresolved questions still visible. *(silent)*

*Adds one procedural list from FP, so the disagreement is shown, not summarized. The display and Selene's closing line are unchanged.* (4 balloons)

### P17
- P1 — Auric governor chamber. Jex helps unload newly arrived crates because his staff are overwhelmed; Naomi pries open a crate beside him.
  - JEX: I'm putting the hazard corrections on the open band. Bookings still cost money.
  - NAOMI: You're still charging.
  - JEX: I lost my stores, not my arithmetic.
- P2 — Naomi's eyes go to Jex's separate slate propped on a crate: Tali's last route token, no return.
  - NAOMI: Nothing from Tali?
- P3 — Small. Jex looks at the slate a beat, then lifts the next crate. He doesn't hide it this time. *(silent)*
- P4 — Naomi takes the heavier crate. Jex keeps the lighter one and his route receiver; they go back to unloading.
  - NAOMI: Then take the lighter crate. I'll carry the other one.

*Cut Jex's "I'd spend the day staring at that slate" (explains). On Tali he goes silent, as his register requires, and Naomi's "Then take the lighter crate" answers the silence.* (5 balloons)

### P18
- P1 — Gravefire's quiet berth. Tess rests on a service bench, left forearm still bandaged, while dock crews work on the scored radiator behind her. A child from the convoy hovers near the gangway.
  - CHILD: Captain?
  - TESS: What's wrong?
- P2 — The child points across the dock to the intake desk where their mother is filling out arrival papers.
  - CHILD: My mother said five minutes. That was forever ago.
- P3 — Tess looks at the desk, then at the child.
  - CHILD: Do they always come back?
  - TESS: She's right there. I can see her.
- P4 — Tess shifts a small toolbox with her good arm; the child sits beside her and they wait, the working dock in view.
  - TESS: Move that toolbox. There's room.

*FP's "Do they always come back?" gives the season's missing people (Abby, Tali) one plain question. Tess answers only what she can see, which is her register. Fixes the defect: the speaker is now Child (handle child) and the duplicate "Kid" cast entry is gone.* (6 balloons)

- `charactersInline` → Tessa Banks, Child

### P19 — silent, unchanged
- P1 — Dawn. The second Accord convoy forms with less hesitation than the first. *(silent)*
- P2 — Small. Crews still check one another's clocks; nobody explains the procedure. *(silent)*
- P3 — Large. Civilian freighters take the front positions; military ships wait behind. *(silent)*

*Unchanged; silent on purpose.* (0 balloons)

### P20
- P1 — Thunderbreak command at the scheduled shared mark. The board already carries Verge and Shard confirmations. Deka runs the ship from the command chair; Venn stands at the coordination station. *(silent)*
- P2 — Naomi appears on Venn's comm tile.
  - NAOMI: You came back.
  - VENN: You kept asking whether I would.
- P3 — Venn holds Naomi's eyes on the tile.
  - NAOMI: I stopped asking when you stopped answering.
  - VENN: It was easier.
  - NAOMI: For you.
- P4 — Small. Venn, close.
  - VENN: Yes. I'm sorry.
- P5 — Large. Naomi's Verge mark is already in. Venn turns back to the working bridge and opens the next transit window; Deka gives the helm its order.
  - NAOMI: My mark's sent. Don't leave me with the whole crossing again.
  - VENN: I won't. Open the next window.

*Plan A3 trim: "It was easier." / "For you." / "Yes. I'm sorry." The apology now has its own small panel. Deka is in the chair (plan V2, direction only), so Venn's last line is coordination, not a helm order.* (8 balloons)

- `charactersInline` → Commodore Ella Venn, Captain Naomi Sol, Lieutenant Erin Deka
- `directionInline` → Naomi appears on Venn's working comm tile while both remain at their stations; Deka commands Thunderbreak from the chair and Venn works the coordination station. Their unfinished disagreement returns when Naomi admits she stopped asking after Venn stopped answering. Venn acknowledges that silence protected herself at Naomi's expense and apologizes without claiming their disagreement is over. Naomi has already sent the Verge mark; she asks not to carry the next crossing alone. Venn accepts the obligation, then returns to the practical work of opening the window.

### P21 — silent, unchanged
- P1 — Wide orbit. *(silent)*
- P2 — Small. The second convoy threads the lane while unrelated traffic waits, turns and moves on around it. *(silent)*
- P3 — Large. Sunlash peels away on Verge business, Gravefire carries its own people, Thunderbreak holds the shared perimeter; the route works because people are using it. *(silent)*

*Unchanged; silent on purpose.* (0 balloons)
