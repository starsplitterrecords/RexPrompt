# Rex Fleet Issue 6: punch-up proposal (OPS-0060, WR)

**Status: proposal for publisher approval (Option B). Nothing is compiled.** Base: origin/main `a0bc606f`. Machine-readable version: `rex-fleet-i06.json`.

1. **Pages.** Dialogue changes on 10 of 16 story pages. The other 6 are unchanged because they already work or are silent by design: P08, P10, P11, P12, P13 and P16. All 16 pages move to clean panel mode, with drawable actions and every line assigned to a panel. Talk pages carry 4–9 balloons; P10 and P13 stay silent. Page count unchanged.
2. **Three best improvements.**
   - P06: Tess answers Raid's order with "No." and then "Gravefire leaves with me." (FP) in place of "Gravefire won't fire on a medical convoy."
   - P03: Halev says "Food first. Medicine second." Jex asks "Want a minute to make that sound less awful?" Halev: "No. I'll start with the part that's true."
   - P01: the Shard captain closes the scene: "My youngest is six. I'll explain that at supper."
3. **Protected facts, Venn arc and defects.**
   - Abby and Tess are best friends: "in front of her sister" (P06) and "Both sisters" (P07, which CAN didn't list) are corrected.
   - P15 carries the Venn arc's consent beat (plan §V1). Dominion asks for Thunderbreak as a coordination platform for Venn; Deka answers "Send me her limits in writing." Venn does not appear and is not reinstated; Deka still commands.
   - P03 defect fixed (Halev orders the times sent before Jex sends them). P12 cast gap fixed (generic Shard Captain added).
4. **You decide.** Nothing beyond the I5 question on `@starsplit.officer`, which doesn't arise here: P14's officer is already a generic.
5. **Verified.** I applied the JSON to a scratch copy outside the repo and ran the real assembler. All 21 units assemble; every dialogue line on every story page starts with "Panel N —"; every proposed line appears verbatim; the five non-story units are byte-identical.

**Non-story units.** No protected-fact corrections are needed in the I6 cover, editorial, cast or teaser. Deka is already in the cast, and Venn appears in none of them.

**For COS, outside WR page work.** `characters.json` still calls Abby and Tess sisters; it reaches the I6 cover, cast and end matter (CAN B2).

## Pages

### P01
- P1 — Wide: Shardfall's Arena Vault. A Shard captain in a work jacket with one freshly patched sleeve stands before the seated Trade Mask. A live Auric feed glows on the wall.
  - TRADE MASK: The manifests. Inspection access. Then the grain moves.
  - CAPTAIN: It was inspected when it was loaded.
  - TRADE MASK: By Verge hands.
- P2 — Small. The Trade Mask lays a plain manifest beside a plot of loaded freighters held at the Gate. The captain doesn't look at it.
  - CAPTAIN: My crew has family at those doors.
  - TRADE MASK: Then they can learn whose signature we're waiting for.
- P3 — Large. The captain watches the feed: ordinary Auric residents pressing at a locked ration door. The Trade Mask remains seated, unmoved.
  - TRADE MASK: A position has to last longer than one meal.
  - CAPTAIN: My youngest is six. I'll explain that at supper.

*Six balloons became seven. Trade's security argument ("a route that raiders can't use to move weapons tomorrow") was a speech; FP's "A position has to last longer than one meal." is colder. The captain gets the page's one dry line, from FP, and it points at who pays.* (7 balloons)

### P02
- P1 — Auric's governor chamber. Halev holds his worn ration tally, the twenty-eight-crate shortfall still on it; residents wait in the hall beyond the open door.
  - HALEV: Still twenty-eight short.
- P2 — Small. Jex shows two field alignments thirty minutes apart on his slate; Shard pickets sit across both. Naomi leans in.
  - JEX: Two windows tonight. Thirty minutes apart.
  - NAOMI: And the pickets?
  - JEX: On both.
- P3 — Naomi looks through the chamber window at the loaded food ships, the medical transports and the waiting civilian skiffs. Halev and Jex watch her work it out.
  - NAOMI: The first is narrow. Freighters can take it if nobody gets adventurous.
  - HALEV: And the clinic ships? Ours and the Shard ones.
  - NAOMI: They need the second. They can't take the shear.
  - JEX: If the shear gives us thirty minutes.

*Naomi's "First carries food" made Halev's P03 choice for him. Now the page lays out the two windows and stops before anyone decides. Naomi gets the one dry line ("if nobody gets adventurous", FP). The medicine still serves both Auric and Shard clinics.* (8 balloons)

### P03
- P1 — Halev holds the deficit tally while his civil teams work the supply counter. Jex and Naomi wait on his word.
  - HALEV: Food first. Medicine second.
  - JEX: Want a minute to make that sound less awful?
  - HALEV: No. I'll start with the part that's true.
- P2 — Small. Halev nods to Jex. Jex sends both window timings from his slate to the civilian captains and the independent escorts.
  - HALEV: Send both windows to every captain.
  - JEX: Billie included.
  - HALEV: Every captain.
- P3 — Large. Naomi heads out the door for Sunlash; behind her the medical cargo stays stacked and waiting.
  - NAOMI: I'll lead the food freighters.

*Defect fixed: Halev now orders the times sent (P2) before Jex sends them. FP's "Food first. Medicine second." / "I'll start with the part that's true." gives Halev the decision without justifying it. "Billie included." / "Every captain." says what open timing costs in two balloons.* (7 balloons)

### P04
- P1 — Thunderbreak's tactical display: Shard picket hulls hold their positions across both Gate approaches while their identification beacons blink out one by one. Tactical reports from her console.
  - TACTICAL: Shard transponders are going dark. The hulls haven't moved.
  - DEKA: Then track the hulls.
- P2 — Small. On Thunderbreak's repaired command deck, Deka keeps the cruiser's own Fleet identification lit.
  - DEKA: Keep ours identified. Civilian pilots need to know where we are.
  - TACTICAL: Gravefire wants yesterday's overlap. She's still flagged hostile.
- P3 — Large exterior. Thunderbreak's defensive coverage and Gravefire's meet around the civilian skiffs. The ships stay separate; nothing joins.
  - DEKA: Hold it open for the skiffs. Their captain keeps the lead.

*"Then track the hulls." (FP's measured-positions point, cut down to Deka's procedural register) is new. Tactical's "still flagged hostile" makes Deka's unchanged last line an answer to the registry.* (5 balloons)

### P05
- P1 — The Arena Vault. Abby brings a Shard clinic manifest before the Trade Mask; Tess stands at her side.
  - ABBY: Our clinics are on this manifest. Shard patients.
- P2 — Small. The same sealed medicine cases appear on the clinic requisition and on the blockade order, side by side.
  - TRADE MASK: I approved that manifest. Inspection still comes first.
  - TESS: The pharmacists inspected every case. I've seen the seals.
  - TRADE MASK: We require household lists. Recipient names.
- P3 — Large. Tess faces the Trade Mask; on the vault's feed the medical freighters sit blocked at the Gate.
  - TESS: You want to know it's medicine. You're asking where every sick person sleeps.
  - TRADE MASK: Only people with something to hide fear inspection.

*Seven balloons became six. Trade's demand for household lists (FP) makes the coercion concrete, and Tess names it in one line. The offer to inspect aboard Gravefire is cut; the next page's refusal does that work.* (6 balloons)

### P06
- P1 — The Arena Vault. The Raid Mask gives Tess the order directly.
  - RAID MASK: Gravefire will interdict the second window.
- P2 — Tess refuses. Her best friend Abby stands beside her and doesn't intervene. The Raid Mask declares her command forfeit.
  - TESS: No.
  - RAID MASK: Then your command is forfeit.
  - TESS: Gravefire leaves with me.
- P3 — Small. A courier hands Abby a slate of real fleet positions; Abby counts seven inner-line captains.
  - ABBY: How many of my captains still hold the Gate line?
  - COURIER: Seven. Most of the inner line.
- P4 — Large. Abby gives the no-replacement order. The three Masks register the break.
  - ABBY: Keep their positions. No replacements before the crossing.

*Protected fact: "in front of her sister" corrected to her best friend. Tess's refusal is now FP's "No." (the published-art pattern), and "Gravefire leaves with me." puts on the page that she keeps her ship. Abby doesn't intervene: the choice is Tess's.* (7 balloons)

### P07
- P1 — The Arena Vault threshold. Guards move to separate the two best friends. Tess stares at her own hands.
  - ABBY: What are you looking at?
  - TESS: My hands. Waiting for them to stop.
- P2 — Tess points down the service passage toward Gravefire's dock; Abby glances at the communications bay door.
  - ABBY: They'll cut the official channel as soon as I transmit.
  - TESS: Gravefire can relay to the captains' ship net.
  - ABBY: They risk their commands if they listen.
  - TESS: Then ask them. Don't order them.
- P3 — Abby straightens the repaired cuff of Tess's flight coat; Tess lets her. Then they part: Abby into the communications bay, Tess toward Gravefire's dock. *(silent)*

*Protected fact: "Both sisters" corrected to best friends. FP gives the friendship two silent gestures (the shaking hands, the cuff) in place of declarations. "Then ask them. Don't order them." sets up P12 and keeps the rule that Abby asks other captains and never commands them.* (6 balloons)

### P08 — dialogue unchanged
- P1 — Veil Market hangar. Sunlash and two loaded food freighters wait at the departure line; Jex at Naomi's side with his slate.
  - JEX: First gap's forming. Starboard shear is drifting across the marker.
- P2 — Small. On Jex's slate the field marker and drifting starboard shear show why the heavy freighters can't make the tight line. Naomi looks out at them.
  - NAOMI: Those freighters can't make that turn.
  - JEX: Lead wide, and the pickets see you sooner.
- P3 — Large. Naomi launches Sunlash along the wider outer path, in full view of the pickets, the freighters in her wake.
  - NAOMI: Tell them to stay in my wake. I'll take the exposed edge.

*Unchanged dialogue; it already works ("I'll take the exposed edge.").* (4 balloons)

### P09
- P1 — Exterior. Gravefire lifts from the Shard dock with medical freighters and civilian skiffs in its wake; its port radiator is still scored. Inset: Tess at Gravefire's comm.
  - TESS: Thunderbreak, Gravefire. Medical holds and skiffs in my wake. Request the overlap.
- P2 — Small split: Tess on Gravefire's working bridge; Deka on Thunderbreak's command deck. Each is at her own controls.
  - DEKA: Extending sixty klicks on your side. The Gate lane is yours.
  - TESS: I'll keep the skiffs inside it.
  - DEKA: Please do. My engineer says the port bus has one more degree in it.
  - TESS: Listen to your engineer. Mine says the same.
- P3 — Large exterior. A limited defensive shield overlap surrounds the separate civilian hulls before they enter the window. *(silent)*

*Three balloons became five. FP's port-bus exchange gives two captains on damaged ships one dry beat between them; Tess's "Mine says the same." is the radiator damage spoken once. No Venn.* (5 balloons)

### P10 — dialogue unchanged
- P1 — Large exterior: stable star geometry and the physical Gate markers. *(silent)*
- P2 — Sunlash leads two freighters on an exposed wide turn; picket ships rotate to track them. *(silent)*
- P3 — The rear freighter clips a fixed guide marker; its outboard navigation mast folds. *(silent)*
- P4 — Small. In Sunlash's cockpit Naomi gives the damaged freighter a visual line before the shear closes. *(silent)*
- P5 — Large. Both freighters reach the Auric side, the bent mast visible. *(silent)*

*Unchanged; silent on purpose.* (0 balloons)

### P11 — dialogue unchanged
- P1 — The Arena Vault. On Auric tracking, the first food convoy is through and the medical convoy is approaching. The emissary reports to the Trade Mask.
  - EMISSARY: Two food freighters through. The second convoy is approaching.
- P2 — The Trade Mask gives the order to relieve the seven.
  - TRADE MASK: Relieve Saville's captains. Put loyalists across the inner line.
- P3 — Small. The emissary traces on the plot how far the replacements still have to travel.
  - EMISSARY: All seven hold the useful positions. Replacements can't reach them before this window.
- P4 — Large. The Trade Mask sends the outer loyalist ships to close the second approach.
  - TRADE MASK: Then use the ships we still command. Close the approach.

*Unchanged dialogue; it already works.* (4 balloons)

### P12 — dialogue unchanged
- P1 — The Citadel's service communications bay. Abby works a plain Shard comm station; through the door glass, guards are coming down the corridor.
  - ABBY: Gate captains. Civilian hulls pass. Weapons cold.
- P2 — Small. A remote Shard captain appears on a small comm screen (a voice and a face on screen, not in the room).
  - SHARD CAPTAIN: Triarch order says interdict.
  - ABBY: Mine says passage. Decide which order you'll carry.
  - SHARD CAPTAIN: They'll strip our commands.
- P3 — Large. Abby keeps the broadcast open; on the console, seven captains' channel lights stay lit while they decide.
  - ABBY: They may. I'll put my name first.

*Unchanged dialogue; it is the model for Abby's register ("They may. I'll put my name first."). Cast gap fixed: the Shard Captain joins the page cast as a generic speaker, on screen only.* (5 balloons)

- `charactersInline` → Abby Saville @starsplit.abby.saville; Shard Captain

### P13 — dialogue unchanged
- P1 — Seven distinct inner-line Shard ships hold the Gate; the medical freighter approaches beyond them. *(silent)*
- P2 — The first Shard ship rotates its weapons away; the next hesitates. *(silent)*
- P3 — Small. One by one the others turn their guns; linger on the last ship still deciding. *(silent)*
- P4 — Large wide: all seven have opened the inner line, while outer loyalist hulls begin closing in. *(silent)*

*Unchanged; silent on purpose.* (0 balloons)

### P14
- P1 — Ashfang's command deck. The officer points to a loyalist ship's firing line through Gravefire's skiffs.
  - OFFICER: Loyalist has a firing line through Gravefire's skiffs.
- P2 — Billie gives the order without raising her voice.
  - BILLIE: Cross its bow. Keep our guns cold.
  - OFFICER: Our reserves won't support a fight.
  - BILLIE: Then don't start one.
- P3 — Small wide exterior. Ashfang crosses the loyalist's bow, guns cold; Gravefire holds the skiffs behind it. *(silent)*
- P4 — Large. The loyalist checks its advance as the medical freighters and civilian skiffs pass through the second window. *(silent)*

*Two balloons became four. FP's "Our reserves won't support a fight." / "Then don't start one." is Billie's restrained menace, and it keeps her fuel shortage on the page. The last two panels are silent.* (4 balloons)

### P15
- P1 — Exterior. Both convoys approach Auric separately; the food freighter's bent navigation mast is braced and visible.
  - TACTICAL: Both crossings clear. The food freighter needs a hull team. No weapons fire.
- P2 — Thunderbreak's bridge. Tactical brings up seven Shard hull tracks beside a draft Fleet report. Deka, in the command chair, compares them.
  - DEKA: Identify the seven Shard ships that moved.
  - TACTICAL: The public Fleet report says our escort broke the line.
- P3 — Deka marks the record herself.
  - DEKA: Our shields held. Their captains opened it.
  - TACTICAL: That'll be an awkward correction.
  - DEKA: Good. Awkward suits it.
- P4 — Admiral Dominion appears on the secured command feed. Deka stands to take it. Through the viewport behind her, Auric's dock crews unload food and medicine.
  - DOMINION: I'm requesting Thunderbreak as a coordination platform. For Commodore Venn.
  - DEKA: Send me her limits in writing.

*Venn arc (plan §V1): Dominion's request and Deka's consent beat. "Send me her limits in writing." keeps the command decision Deka's and sets up I7 P04. Venn does not appear and is not reinstated. FP's "Awkward suits it" gives Deka one dry line. Eight balloons.* (8 balloons)

- `summary` → Thunderbreak commander Deka rejects inaccurate Fleet credit for seven independent Shard captains' decision as both convoys dock; the food freighter's damaged mast remains visible. Dominion requests Thunderbreak as a coordination platform for Venn, and Deka asks for the limits in writing before agreeing.
- `charactersInline` → Lieutenant Erin Deka @starsplit.deka; Tactical @starsplit.tactical; Admiral Cael Dominion @starsplit.cael.dominion
- `directionInline` → Deka still commands the repaired cruiser. She neither reinstates Venn nor becomes a spokesperson for the Verge or Shards. Dominion appears only on the secured command feed in panel 4; Venn does not appear. Deka has not accepted the coordination platform: she asks for the written limits first.; Preserve supply and ship damage and the real distinction between shielding and a politically independent decision by Shard captains.

### P16 — dialogue unchanged
- P1 — Tal Corvus service warrens. A market courier with route notes leads civilians into a crowded side passage; the lower route behind them is physically sealed.
  - MARKET COURIER: They sealed the lower route. The chalk sent us through here.
- P2 — Tess keeps room for a slower resident and waves people along a working rail.
  - TESS: Keep right. Leave room for the ones behind you.
- P3 — The courier stops at a steel seam where a faint violet seep throws an odd, doubled reflection. Tess looks, and keeps her hands off it.
  - MARKET COURIER: What's happening to that seam?
  - TESS: I don't know. Keep your hands off it.
- P4 — Small. The last civilians exit safely; the seep is still there on the seam. *(silent)*
- P5 — Large separate cutaway: at the Citadel, the Fear Mask watches the raw, unedited footage of the warren and gives the order to keep it.
  - FEAR MASK: Keep the whole recording.

*Unchanged dialogue; it already works ("Keep right. Leave room for the ones behind you.").* (5 balloons)
