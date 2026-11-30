# Panel-to-dialogue mapping proposal: Rex Fleet Issue 9 (`rex-fleet::rex-fleet-i09`)

Status: PROPOSAL for publisher approval (Option B). Nothing has been written to `data/`. Action text and dialogue are unchanged; this adds only the line-to-panel link that `promptPanelMode: "clean"` requires.

Confidence: CLEAR = the panel action names the speaker/beat (or the line carries authored `Panel N` subtext); JUDGMENT = reasoned placement (reason given).

Scope: every story page in the issue with no approved draft, a multi-entry panelPlan and no promptPanelMode. Cover and editorial pages were not reviewed (out of scope for this assignment).

Totals: CLEAR 77, JUDGMENT 0 across 17 units.

Recommendation: set clean on 17 units; 0 units are blocked until the publisher approves correcting their authored `Panel N` subtext (it names panels the page does not have); 0 cover/editorial units should stay as they are.

## RF_I09_P01

- File: `data/shows/rex-fleet-s1/encoded/pages_i09.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 5, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | A broad, working Veil Market: Shard traders repair scales and move crates beneath practical worklights; a long ration queue stops at closed bonded reserve shutters. Every civilian has a task or destination. | (none) |
| 2 | The Shard caregiver helps a weary adult stallholder move out of the crush; she looks up at Jex on the balcony, holding a stack of contracts, while Naomi studies the queue below. | L0 Caregiver: "The last public bins are empty. I've sent people home with nothing." [CLEAR]<br>L2 Caregiver: "The people in my line paid too. They've been standing out there since before dawn." [CLEAR] |
| 3 | Jex sees a prepaid buyer waiting at the bonded doors and the caregiver bringing an empty ration container. Neither is an abstraction to him. | L1 Jex: "The bonded stores are prepaid. If I take those crates, I owe someone else the same food." [CLEAR]<br>L3 Naomi: "You know who's waiting on both sides of that shutter, Jex." [CLEAR]<br>L4 Jex: "Knowing them doesn't put another crate in the market." [CLEAR] |
| 4 | As Jex turns toward the broker vault with two market guards, a figure in ordinary market clothing joins the balcony traffic behind him. | (none) |

Flags:

- Authored subtext is out of reading order: L2 (Caregiver, Panel 2) follows L1 (Jex, Panel 3). Clean mode keeps dialogue order, so the prompt reads Panel 2, 3, 2, 3, 3.
- Every line carries authored 'Panel N' subtext, so the mapping is fixed by the source. Clean mode replaces the '(Panel N)' subtext with a 'Panel N —' prefix, so no information is lost.
- P1, P4 receive no dialogue.

## RF_I09_P02

- File: `data/shows/rex-fleet-s1/encoded/pages_i09.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 3; CLEAR 3, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | The assassin closes behind Jex in the crowd and produces a short concealed knife, close enough that there is little warning. | L0 Naomi: "Knife!" [CLEAR] |
| 2 | Naomi catches the attacking arm against the balcony rail. The blade still cuts Jex's side; his manifests scatter as he collapses against the wall. | (none) |
| 3 | Market guards chase the attacker into the moving crowd below while Naomi presses a folded cloth against Jex's wound. The attacker is lost among civilians rather than conveniently captured. | (none) |
| 4 | Jex spots a dropped payment chit under the railing and makes Naomi look at it while she struggles to keep him upright. | L1 Jex: "By the rail. His payment chit." [CLEAR]<br>L2 Naomi: "I see it. Keep pressure here." [CLEAR] |

Flags:

- P2 and P3 receive no dialogue; 'Knife!' (L0) is authored Panel 1, before Naomi catches the arm in P2.
- Every line carries authored 'Panel N' subtext, so the mapping is fixed by the source. Clean mode replaces the '(Panel N)' subtext with a 'Panel N —' prefix, so no information is lost.

## RF_I09_P03

- File: `data/shows/rex-fleet-s1/encoded/pages_i09.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 4, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Halev and Naomi get Jex through the broker-vault door where a local medic treats his side. Outside, the pursuit has pushed guards into the ration queue, and residents think the guards are moving against them. | L0 Halev: "The queue thinks your guards attacked them." [CLEAR]<br>L1 Jex: "They were chasing the man who stabbed me." [CLEAR] |
| 2 | In the ration hall, a separate adult agitator shoves into the crowd and hurls a hot flare toward the stalls. It lands in oil-soaked packing material; flame climbs a fabric canopy. | (none) |
| 3 | The caregiver pulls the weary stallholder out of the path of the fire. A small payment voucher falls from the agitator's open satchel; she pockets it before escaping the spreading smoke. | L2 Caregiver: "Fire in the south row! Clear the aisle!" [CLEAR] |
| 4 | Back in the vault, Halev hears the alarm and sees the first smoke pushing under the door. Naomi has the assassin's chit in one hand and blood on the other. | L3 Naomi: "We're not safe in here." [CLEAR] |

Flags:

- Every line carries authored 'Panel N' subtext, so the mapping is fixed by the source. Clean mode replaces the '(Panel N)' subtext with a 'Panel N —' prefix, so no information is lost.
- P2 receives no dialogue.

## RF_I09_P04

- File: `data/shows/rex-fleet-s1/encoded/pages_i09.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 5, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | The market fire appears on Thunderbreak's live feed as Sera's Auric civic connection opens. Venn can see wounded people being carried through smoke by local crews. | L0 Officer: "People are coming out burned. Market crews can't carry them all." [CLEAR] |
| 2 | Sera stands among Auric residents preparing the only available receiving space. She asks for medical transport and treatment crews at the market exits. | L1 Sera: "Auric will take the wounded. Bring medics to the exits." [CLEAR] |
| 3 | An officer marks an armed escort route across the congested market approaches. Venn stops it while Sera states the authorization limit. | L2 Venn: "Armed escort?" [CLEAR]<br>L3 Sera: "Medical aid is the request. No Fleet weapons in the market." [CLEAR] |
| 4 | Venn removes the armed route and dispatches medical shuttles toward the permitted perimeter; the warships hold their position. | L4 Venn: "Launch the medical crews. Keep the frigates outside." [CLEAR] |

Flags:

- Every line carries authored 'Panel N' subtext, so the mapping is fixed by the source. Clean mode replaces the '(Panel N)' subtext with a 'Panel N —' prefix, so no information is lost.

## RF_I09_P05

- File: `data/shows/rex-fleet-s1/encoded/pages_i09.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 7; CLEAR 7, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Jex arrives supported by Naomi, pale beneath a fresh field dressing. Smoke is spreading into the lower hall, where Halev and the caregiver struggle to keep people away from the closed food shutters. | L0 Halev: "If those doors burn, the food burns with them." [CLEAR] |
| 2 | A local clerk explains that paid claims cover the reserve stores, while the caregiver holds up the empty ration container from the opening page. | L1 Caregiver: "They won't move away from the shutters while they think the food is being kept from them." [CLEAR] |
| 3 | Jex puts his own bonded seal into the shutter control. The clerk realizes Jex, not the crowd, will be liable to the buyers. | L2 Clerk: "Those are bonded stores. The buyers can claim everything you own." [CLEAR]<br>L3 Jex: "I know their names. Open the reserves." [CLEAR]<br>L4 Clerk: "You'll still owe them for every crate." [CLEAR]<br>L5 Jex: "I'll deal with them myself. Tell the guards to let the food through." [CLEAR] |
| 4 | The shutters rise. Actual food appears and the pressure at the doors eases; the caregiver organizes people to pass crates toward the wounded rather than scramble for them. | L6 Naomi: "Clear a path. I need people carrying those crates, not fighting over them." [CLEAR] |

Flags:

- Clerk (L2, L4) is not in charactersInline; generic role named in P2's action.
- Every line carries authored 'Panel N' subtext, so the mapping is fixed by the source. Clean mode replaces the '(Panel N)' subtext with a 'Panel N —' prefix, so no information is lost.

## RF_I09_P06

- File: `data/shows/rex-fleet-s1/encoded/pages_i09.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 3; CLEAR 3, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | From its distinct Trade position, the Trade Mask watches reports of the private bonded reserves opening, with clearly separated Triarch masks and seating. | L0 Trade Mask: "Close the reserve doors." [CLEAR] |
| 2 | The Trade Mask orders the shutters closed. The emissary explains their seals are Jex's, not the council's, and cannot be remotely reversed. | L1 Emissary: "They're bonded to Marrin. His seal opened them." [CLEAR] |
| 3 | The Trade Mask turns to what it does control: a local security force moves rigid barriers across the east freight crossing, blocking market deliveries and access toward the medical perimeter. | L2 Trade Mask: "Close the east freight crossing. Keep the shipments inside." [CLEAR] |

Flags:

- Every line carries authored 'Panel N' subtext, so the mapping is fixed by the source. Clean mode replaces the '(Panel N)' subtext with a 'Panel N —' prefix, so no information is lost.

## RF_I09_P07

- File: `data/shows/rex-fleet-s1/encoded/pages_i09.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 4, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | A Fleet medical shuttle touches down outside the market boundary; medics emerge with stretchers and supplies while armed Fleet ships remain well back. | (none) |
| 2 | At the east freight crossing, Triarch personnel stand behind newly installed hard barriers. Local wounded can be seen beyond them, but the medics cannot move the stretchers through. | L0 Medic: "They've shut the east crossing. Our stretchers won't fit past the barrier." [CLEAR] |
| 3 | Thunderbreak receives the obstruction. Venn studies the blocked route against the market's older service structure, then turns to her officer. | L1 Officer: "We can put a frigate over the crossing." [CLEAR]<br>L2 Venn: "Not over those people. Find me a market entrance the locals can open." [CLEAR] |
| 4 | The shuttle crew starts relocating by the unguarded west side on Venn's order, taking equipment they can carry rather than driving through civilians. | L3 Medic: "We'll move west on foot." [CLEAR] |

Flags:

- Every line carries authored 'Panel N' subtext, so the mapping is fixed by the source. Clean mode replaces the '(Panel N)' subtext with a 'Panel N —' prefix, so no information is lost.
- P1 receives no dialogue.

## RF_I09_P08

- File: `data/shows/rex-fleet-s1/encoded/pages_i09.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 4, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Naomi supports the bandaged Jex through a narrow back service corridor as she compares the attacker's recovered payment chit with a few targeted reserve purchases on Jex's slate. | (none) |
| 2 | Naomi shows him that two supposedly incoming food cargos were paid to turn aside before the riot, while other delays remain genuine and unexplained. | L0 Naomi: "Two loads were paid to turn back. The rest really were late." [CLEAR]<br>L1 Jex: "The knife was paid from this account too." [CLEAR] |
| 3 | Beside the finance entries on Jex's separate personal slate, the only readable interface text is TALI ROUTE TOKEN — NO RETURN. Naomi sees the unanswered search but does not touch it. | L2 Naomi: "That links a payment. It doesn't tell us whose account it is." [CLEAR] |
| 4 | Jex closes the personal slate, not the trade records, and forces himself to keep walking despite the wound. | L3 Jex: "Then we find who spends from it." [CLEAR] |

Flags:

- Every line carries authored 'Panel N' subtext, so the mapping is fixed by the source. Clean mode replaces the '(Panel N)' subtext with a 'Panel N —' prefix, so no information is lost.
- P1 receives no dialogue.

## RF_I09_P09

- File: `data/shows/rex-fleet-s1/encoded/pages_i09.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 4, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Jex and Naomi return to the central hall: the food moves steadily out of the reserves, but the same lane is clogged with people and crates while the fire spreads along an adjacent vendor row. | (none) |
| 2 | The caregiver and an adult stallholder pull a hose toward a sealed west freight passage, stopped by the broker's bonded door. | L0 Caregiver: "We can't get the hose through the food line." [CLEAR]<br>L1 Naomi: "That west door is yours." [CLEAR] |
| 3 | Jex takes his key-seal from inside his jacket and presses it into the caregiver's hand. The locked freight passage opens onto an older clear service route. | L2 Jex: "It won't be locked tonight. Take the seal." [CLEAR] |
| 4 | Workers split the movement: wounded toward the west passage, food away from the fire, hose crews into the burning row. Jex cannot reclaim the key without shutting the passage. | L3 Caregiver: "The wounded first. Hoses behind me." [CLEAR] |

Flags:

- Every line carries authored 'Panel N' subtext, so the mapping is fixed by the source. Clean mode replaces the '(Panel N)' subtext with a 'Panel N —' prefix, so no information is lost.
- P1 receives no dialogue.

## RF_I09_P10

- File: `data/shows/rex-fleet-s1/encoded/pages_i09.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 5, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Halev uses a portable civic link in the smoky market to reach Sera in Auric. He can see a resident sleeping beside her belongings on the floor of the already crowded east concourse. | L0 Halev: "We've got burn victims coming. The east concourse is already full." [CLEAR] |
| 2 | Sera walks among existing residents as treatment stretchers are carried in. A tired adult resident moves to protect an elderly companion's bed. | L1 Resident: "He can't make it up another flight of stairs." [CLEAR] |
| 3 | Halev sees that they cannot simply clear the hall. Sera adjusts the placement herself and orders treatment cots along the open central aisle rather than removing anyone. | L2 Sera: "He stays. Put the treatment beds alongside us." [CLEAR]<br>L3 Halev: "We'll be eating into tomorrow's stores." [CLEAR] |
| 4 | The first wounded person arrives beside, not in place of, the people already sheltering there. | L4 Sera: "I'll explain breakfast to them. Bring the wounded." [CLEAR] |

Flags:

- Every line carries authored 'Panel N' subtext, so the mapping is fixed by the source. Clean mode replaces the '(Panel N)' subtext with a 'Panel N —' prefix, so no information is lost.

## RF_I09_P11

- File: `data/shows/rex-fleet-s1/encoded/pages_i09.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 5, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | A vendor-row canopy collapses toward the west freight passage. Naomi pulls an adult vendor out from under falling framework as the caregiver keeps civilians moving through Jex's unsealed door. | (none) |
| 2 | The fire hose cannot reach the burning framework without cutting through a bonded storeroom full of Jex's remaining goods. | L0 Naomi: "The hose can't reach the fire from this side." [CLEAR]<br>L1 Caregiver: "The storeroom would give us a straight run." [CLEAR] |
| 3 | Jex, braced against a support and visibly unable to carry a hose, sees the stock that would repay the prepaid buyers. He breaks the store seal and gives the workers access. | L2 Jex: "Cut through it." [CLEAR]<br>L3 Naomi: "That's what's left of your bonded stock." [CLEAR]<br>L4 Jex: "There are people on the other side." [CLEAR] |
| 4 | Workers drag hoses through the opened room as fire and suppression water destroy the packed stock. The west rescue lane stays open, but the commercial loss is unmistakable. | (none) |

Flags:

- Every line carries authored 'Panel N' subtext, so the mapping is fixed by the source. Clean mode replaces the '(Panel N)' subtext with a 'Panel N —' prefix, so no information is lost.
- P1, P4 receive no dialogue.

## RF_I09_P12

- File: `data/shows/rex-fleet-s1/encoded/pages_i09.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 4, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | On Thunderbreak's tactical display, the east crossing remains sealed while a ground-level camera now shows civilians and hose crews using Jex's reopened west freight passage. | (none) |
| 2 | An officer keeps an armed frigate ready above the east lane. The crossing is narrow and crowded; any aggressive pass would bring weapons and ship wash over active evacuations. | L0 Officer: "The frigate can clear that crossing in one pass." [CLEAR]<br>L1 Venn: "There's a crowd beneath it. Land the medics west." [CLEAR] |
| 3 | Venn sends the medical shuttle around to a smaller west landing. Medics unload what they can carry and meet local workers coming through the opened freight route. | L2 Medic: "We can carry the kits through Marrin's passage." [CLEAR] |
| 4 | Venn watches the first injured civilian reach a stretcher. The frigate has not moved. | L3 Venn: "Take the time you need. Leave the frigate out of it." [CLEAR] |

Flags:

- Every line carries authored 'Panel N' subtext, so the mapping is fixed by the source. Clean mode replaces the '(Panel N)' subtext with a 'Panel N —' prefix, so no information is lost.
- P1 receives no dialogue.

## RF_I09_P13

- File: `data/shows/rex-fleet-s1/encoded/pages_i09.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 4, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | At a scorched but standing counter, Naomi sets down the assassin's recovered payment chit. The caregiver places beside it the small voucher dropped by the flare-thrower. | L0 Caregiver: "The man who threw the flare dropped this." [CLEAR] |
| 2 | Jex checks the two physical seals while Naomi compares them against actual route logs: some late shipments were never diverted, but two paid consignments were turned away. | L1 Naomi: "Three cargos were delayed. Two were paid to turn back." [CLEAR] |
| 3 | Jex overlays the corresponding purchase entries and the two chits. The financial relationships converge on one shell account tree, without naming the ultimate controller. | L2 Jex: "The knife, the flare and those purchases went through the same account tree." [CLEAR]<br>L3 Naomi: "We can prove the payments. Not who gave the orders." [CLEAR] |
| 4 | They look through the ruined hall at people queuing for the remainder of the released food. Evidence of manipulation does not make the missing food reappear. | (none) |

Flags:

- Every line carries authored 'Panel N' subtext, so the mapping is fixed by the source. Clean mode replaces the '(Panel N)' subtext with a 'Panel N —' prefix, so no information is lost.
- P4 receives no dialogue.

## RF_I09_P14

- File: `data/shows/rex-fleet-s1/encoded/pages_i09.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 8; CLEAR 8, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Naomi prepares copies of the proof packet for independent market receivers and Auric, with physical chits and Jex's authenticated trade entries beside her. | (none) |
| 2 | Jex leaves his own reserve contracts in the packet despite the caregiver knowing what people will conclude. | (none) |
| 3 | Naomi asks about Tali's private refuge routes. Jex physically separates her protected slate from the evidence and does not reveal addresses or passage coordinates. | L1 Jex: "Leave them in." [CLEAR]<br>L2 Caregiver: "People will see who got food first." [CLEAR]<br>L3 Jex: "They should. I kept those shutters closed." [CLEAR]<br>L5 Jex: "Separate slate. She trusted me to keep people hidden, not use their addresses to save my business." [CLEAR]<br>L7 Caregiver: "I'll carry one through the west passage." [CLEAR] |
| 4 | The caregiver carries a witness duplicate toward the west freight passage as Naomi sends identical packets to Auric and independent market recipients. | L0 Naomi: "These records expose your contracts too." [CLEAR]<br>L4 Naomi: "And Tali's refuge routes?" [CLEAR]<br>L6 Naomi: "I'll send identical copies to Auric and the market." [CLEAR] |

Flags:

- Authored subtext is out of reading order (Panel 4, 3, 3, 3, 4, 3, 4, 3) and conflicts with the actions: P3 says 'Naomi asks about Tali's private refuge routes', but that question (L4) is authored Panel 4 while Jex's answer (L5) is Panel 3; P2 ('Jex leaves his own reserve contracts in the packet') gets none of the contract lines (L1-L3, authored Panel 3); the caregiver carrying the duplicate is P4 but her line (L7) is Panel 3. The subtext looks scrambled. Clean mode must follow it; the publisher may want the subtext corrected first.
- Every line carries authored 'Panel N' subtext, so the mapping is fixed by the source. Clean mode replaces the '(Panel N)' subtext with a 'Panel N —' prefix, so no information is lost.
- P1, P2 receive no dialogue.

## RF_I09_P15

- File: `data/shows/rex-fleet-s1/encoded/pages_i09.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 6; CLEAR 6, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Dawn-gray light reaches the damaged reserve hall. Market workers pass the last food crates to families; burned pallets and opened stock shelves show the price of surviving the fire. | (none) |
| 2 | An adult prepaid buyer confronts Jex with an empty cargo trolley. The buyer's livelihood and customers depended on the very stock Jex gave away. | (none) |
| 3 | Jex tries to stand straight but the side wound catches him. Naomi does not answer for him. He faces the buyer while the caregiver takes the last crate past them. | L0 Buyer: "You opened stores I'd already paid for. My crews still need to eat." [CLEAR]<br>L1 Jex: "I'll return the deposit." [CLEAR]<br>L2 Buyer: "A deposit isn't food. Do you expect me to explain that to them?" [CLEAR]<br>L3 Jex: "No. I'll tell them myself." [CLEAR]<br>L4 Buyer: "They're waiting at my dock with an empty trolley. Tell them what you knew when you opened those doors." [CLEAR]<br>L5 Jex: "I'll come to your dock. I knew what it would cost them." [CLEAR] |
| 4 | The buyer turns back toward an unfinished ration queue. Jex stays among people he can no longer keep separate from his accounts. | (none) |

Flags:

- All 6 lines are authored Panel 3; P2's confrontation ('An adult prepaid buyer confronts Jex') receives none.
- Every line carries authored 'Panel N' subtext, so the mapping is fixed by the source. Clean mode replaces the '(Panel N)' subtext with a 'Panel N —' prefix, so no information is lost.

## RF_I09_P16

- File: `data/shows/rex-fleet-s1/encoded/pages_i09.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 4, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | At the distinct Fear position, the emissary reports copies of the broker ledger already circulating through independent market receivers and Auric. | L0 Emissary: "The copies reached Auric and the market receivers." [CLEAR] |
| 2 | The Fear Mask studies the exposed financial chain without reaching for the route chalk visible on a distant wall. | L1 Fear Mask: "Take the original seal plates." [CLEAR]<br>L2 Emissary: "The copies will still exist." [CLEAR] |
| 3 | Fear gives an order to seize the original seal plates and paper voucher sources; an enforcement party moves toward the damaged market's broker vault rather than attempting to erase every copy. | L3 Fear Mask: "Then they can argue over which records are authentic." [CLEAR] |

Flags:

- Every line carries authored 'Panel N' subtext, so the mapping is fixed by the source. Clean mode replaces the '(Panel N)' subtext with a 'Panel N —' prefix, so no information is lost.

## RF_I09_P17

- File: `data/shows/rex-fleet-s1/encoded/pages_i09.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 2; CLEAR 2, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | The west freight passage remains smoke-stained and wet. An adult burned stallholder hesitates at an unfamiliar open bonded door, while the caregiver holds Jex's worn key-seal in her hand. | (none) |
| 2 | The caregiver supports the stallholder through the unsealed passage, following an ordinary hand-drawn chalk arrow toward the west landing. No mystical symbols or celebratory inscriptions appear. | L0 Caregiver: "The clinic's through here. Put your weight on me." [CLEAR] |
| 3 | At the exit, Fleet medics accept the wounded person from Shard civilians. Food carriers pass in the other direction, but only a few crates remain. | L1 Medic: "I've got you from here." [CLEAR] |
| 4 | Jex, bandaged and supported by Naomi, watches the caregiver pass his seal to another responsible adult worker so the route can remain open after he leaves. Smoke still rises beyond them. | (none) |

Flags:

- Every line carries authored 'Panel N' subtext, so the mapping is fixed by the source. Clean mode replaces the '(Panel N)' subtext with a 'Panel N —' prefix, so no information is lost.
- P1, P4 receive no dialogue.
## Verification

Verification (2026-11-30): I applied every proposed panelPlan to a scratch copy of origin/main fd0effeb outside the repository, re-encoding the gzip+base64 page files. I set promptPanelMode "clean" on every unit in the five proposals (116 units), including units recommended NOT to switch, so that every mapping was tested. I then ran tools/assemble_recipes.cjs, the real index.html assembler. With source data otherwise unchanged, 100 units assembled and the 16 subtext-blocked units (RF_I10_P04, P05, P06, P08, P10, P11, P13, P16, P18, P20; RF_I11_P02, P03; RF_I12_P04, P08, P11, P12) failed with "Dialogue panel mapping conflicts with authored subtext", as expected. With the 'Panel N' subtext removed from those 16 pages, in the scratch copy only, all 116 units assembled without error. Every dialogue line and every panel action appears verbatim in the assembled text, each line with its 'Panel N —' prefix. Compared with the current original-mode output, the only lines removed are the reformatted panel and dialogue lines and the '(Panel N)' subtext lines, which the prefix replaces. The one exception is RF_I11_COVER, which loses its four DISPLAY placement-subtext lines; it is recommended NOT to switch.
