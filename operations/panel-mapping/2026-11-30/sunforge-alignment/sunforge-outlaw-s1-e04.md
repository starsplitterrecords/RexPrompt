# Sunforge Outlaw S1 Episode 4: panel actions aligned to the dialogue, with final clean-mode mapping (`sunforge-outlaw::sunforge-outlaw-s1-e04`)

1. **Pages changed (15 of 22 story pages):** SUN_S1E04_P01 (Ray added to cast), P03, P04, P06, P09–P15, P17–P20.
2. **Notable rewrites:** P13 P4 no longer quotes the older 'Raina did' exchange (Jessie accuses, Samuel offers a no-kinder word); P04 P4 has Ray answer aloud with his hand on the letter; P06 P4 gives the realization to Eva; P12 P4 gives 'Why?' to Eva; P09 drops Jessie 'learning' what the worker tells Eva.
3. **Publisher question:** None.
4. **Verified:** applied to a scratch copy of origin/main 75adb36a with `promptPanelMode: "clean"` on all 22 story pages; `tools/assemble_recipes.cjs` assembled every page without error, every dialogue line is prefixed `Panel N —` with the proposed panel, and every action appears as `Panel N: <action>`. Outside the panel plan, dialogue prefixes and the cast block, the assembled text is identical to the current output.
5. **Scope:** PROPOSAL (Option B), not compiled. Dialogue is untouched and governs; only contradicting actions are rewritten. COVER, EDITOR and TEASER keep their current plan. Supersedes the story-page panelPlans in `../sunforge-outlaw-s1-e04.md`.

Lines are numbered L0… in dialogue order. Machine-readable: `sunforge-outlaw-s1-e04.json` (every story page: full proposed panelPlan, cast additions, old/new actions).

## SUN_S1E04_P01 — The Relay

- Why: Ray is drawn in P4 but missing from the cast.
- Characters: add `C_sun_ray` (Ray Silvestro) — existing shelf entry

- P4 old: A conspicuously refined man at a prepared table notices Brandon before Brandon notices him.
- P4 new: Ray, a conspicuously refined man at a prepared table, notices Brandon before Brandon notices him.

| Panel | Action | Lines |
|---|---|---|
| 1 | Wide public relay beneath an old tower: patched shade, message boards, communal tables, sleeping travelers, worn equipment housings and people moving through without ceremony. | (none) |
| 2 | Eva scans coats and faces for the preacher Isabella described. | L0 Eva: "If Samuel came through here, somebody will remember him." |
| 3 | Jessie heads toward a parts counter. Brandon follows the smell of food. | L1 Jessie: "Find him after we find fuel and a belt that isn't held together by wire."<br>L2 Brandon: "I'm adding lunch to the list." |
| 4 | Ray, a conspicuously refined man at a prepared table, notices Brandon before Brandon notices him. | (none) |

## SUN_S1E04_P03 — A Table for Two

- Why: P2 described Ray saying he had waited since morning; the line is only that the preacher said Brandon would arrive today.

- P2 old: Ray notes that he has waited since morning because he was told the Surveyor would arrive today.
- P2 new: Ray tells Brandon the preacher said he would arrive today. The second cup on the table has gone cold.

| Panel | Action | Lines |
|---|---|---|
| 1 | Ray gestures to the second chair. Brandon initially remains standing while travelers navigate around the tableau. | L0 Ray: "You came all this way to stand?"<br>L1 Brandon: "I came because the road comes through here." |
| 2 | Ray tells Brandon the preacher said he would arrive today. The second cup on the table has gone cold. | L2 Ray: "The preacher said you would arrive today." |
| 3 | Eva stays within earshot rather than pretending this is private. | L3 Eva: "Did he give you a name?"<br>L4 Ray: "Samuel Hayes." |
| 4 | Brandon finally sits, keeping his hands away from Ray's letter and sidearm. | (none) |

## SUN_S1E04_P04 — The Surveyor's Debt

- Why: P3 had Brandon asking for evidence; his line asks which of the three sold it. P4 had Ray reaching for the letter instead of answering, but he answers aloud.

- P3 old: Brandon asks what evidence connects the Surveyor to the betrayal besides the route being compromised.
- P3 new: Brandon asks which of the three men sold the route.
- P4 old: Ray produces the sealed letter Samuel gave him rather than answering from memory.
- P4 new: Ray answers from memory, one hand resting on the sealed letter Samuel gave him. Brandon separates that man from himself.

| Panel | Action | Lines |
|---|---|---|
| 1 | Ray rotates the brass token between two fingers while describing a convoy route through a narrow cut years earlier. | L0 Ray: "Six wagons went through Kestrel Cut. Two came out." |
| 2 | He does not perform grief broadly; the specificity of names, cargo and distances makes the grievance personal. | L1 Ray: "Only three people had the revised route. One of them was the Surveyor." |
| 3 | Brandon asks which of the three men sold the route. | L2 Brandon: "And you know which of the three sold it?" |
| 4 | Ray answers from memory, one hand resting on the sealed letter Samuel gave him. Brandon separates that man from himself. | L3 Ray: "I know which one vanished with money afterward."<br>L4 Brandon: "Then you have a grievance with that man. Not with me." |

## SUN_S1E04_P06 — What Samuel Promised

- Why: P3 narrated Samuel's offstage instructions; P4 gave Eva's realization to Brandon.

- P3 old: Samuel told Ray the man might deny the title and urged him to ask about Kestrel Cut directly.
- P3 new: Brandon says honestly that none of it means anything to him. Ray is unsurprised; Samuel warned him about the denial.
- P4 old: Brandon realizes the encounter was designed to provoke knowledge, not merely recognition.
- P4 new: Eva names what Samuel did before Brandon does. Brandon's face shows he has caught up: the meeting was built to draw out knowledge, not recognition.

| Panel | Action | Lines |
|---|---|---|
| 1 | Eva asks Ray to repeat Samuel's words as closely as he can rather than summarize them. | L0 Eva: "What did Samuel tell you to ask?" |
| 2 | Ray dislikes the interrogation but answers because he wants Brandon to hear the promise. | L1 Ray: "Kestrel Cut. The revised route. The fourth marker." |
| 3 | Brandon says honestly that none of it means anything to him. Ray is unsurprised; Samuel warned him about the denial. | L2 Brandon: "I don't know any of those."<br>L3 Ray: "He said you might say that." |
| 4 | Eva names what Samuel did before Brandon does. Brandon's face shows he has caught up: the meeting was built to draw out knowledge, not recognition. | L4 Eva: "He built the denial into the test again." |

## SUN_S1E04_P09 — Looking for Samuel

- Why: P2 had Jessie learning something nobody tells her; P3 rewrote Jessie's 'stay with the table' as an older line.

- P1 old: Eva asks relay workers about a weathered preacher in a faded coat. Several remember him because he helped with an argument in a side room.
- P1 new: Eva asks a relay worker about a weathered preacher in a faded coat. The worker remembers him and points toward a side room by the tower stairs.
- P2 old: Jessie learns he has not left the settlement; he is still tending to a family after a child was hurt.
- P2 new: Jessie looks where the worker points: through the side-room doorway, a family is gathered around a hurt child.
- P3 old: Ray insists on coming. Jessie tells him he can stay where Brandon can see him.
- P3 new: Ray rises to come along. Jessie tells him to stay with the table; he bristles at being supervised, and she does not back down.

| Panel | Action | Lines |
|---|---|---|
| 1 | Eva asks a relay worker about a weathered preacher in a faded coat. The worker remembers him and points toward a side room by the tower stairs. | L0 Worker: "Preacher's still here. Side room by the tower stairs."<br>L1 Eva: "How long has he been here?"<br>L2 Worker: "Two days." |
| 2 | Jessie looks where the worker points: through the side-room doorway, a family is gathered around a hurt child. | (none) |
| 3 | Ray rises to come along. Jessie tells him to stay with the table; he bristles at being supervised, and she does not back down. | L3 Jessie: "Ray, stay with the table."<br>L4 Ray: "You think I need supervision."<br>L5 Jessie: "I think everyone in this room does right now." |
| 4 | Eva heads toward the side rooms alone while Jessie keeps the public-room situation stable. | (none) |

## SUN_S1E04_P10 — The Preacher

- Why: P4 had Samuel finish the bandage before speaking; his line asks Eva to wait mid-bandage.

- P4 old: Samuel notices Eva watching but finishes tying the bandage before addressing her.
- P4 new: Without looking up, Samuel asks Eva to wait until the bandage is done. The boy looks from Samuel to Eva, curious.

| Panel | Action | Lines |
|---|---|---|
| 1 | Eva follows the description into a side room and finds Samuel crouched at a bench wrapping a boy's palm. | (none) |
| 2 | Two adults argue about whose negligence caused the fall. Samuel keeps attention on the boy rather than adjudicating blame. | (none) |
| 3 | Eva recognizes the sun-faded coat Isabella described. | L0 Eva: "Isabella Torres remembers you." |
| 4 | Without looking up, Samuel asks Eva to wait until the bandage is done. The boy looks from Samuel to Eva, curious. | L1 Samuel: "Give me until the bandage is done."<br>L2 Boy: "Who is Isabella?"<br>L3 Samuel: "Someone I owe a better conversation."<br>L4 Eva: "You owe several." |

## SUN_S1E04_P11 — Finish the Bandage

- Why: Eva speaks in P4 but no action names her.

- P4 old: Once the family leaves, Samuel washes blood and dust from his hands and turns to them.
- P4 new: Once the family leaves, Samuel washes blood and dust from his hands and turns to Jessie and Eva.

| Panel | Action | Lines |
|---|---|---|
| 1 | Samuel has the boy flex his fingers and checks circulation before releasing the hand. | (none) |
| 2 | He redirects the adults from blaming each other toward fixing the loose stair board that caused the fall. | L0 Samuel: "The board is still loose. Fix that before deciding whose fault it was." |
| 3 | Jessie arrives, sees the situation and waits against the wall rather than interrupting. | (none) |
| 4 | Once the family leaves, Samuel washes blood and dust from his hands and turns to Jessie and Eva. | L1 Jessie: "You make it difficult to decide what kind of man you are."<br>L2 Samuel: "Most people do, up close."<br>L3 Eva: "Tell us why you sent Ray after Brandon." |

## SUN_S1E04_P12 — Isabella's Name

- Why: P3 omitted Jessie's question; P4 gave Eva's 'Why?' to Jessie.

- P3 old: He says Merritt was already a story at the Mirage before he arrived; he learned it from a traveler, then deliberately amplified it.
- P3 new: Jessie asks whether he started the Merritt story. Samuel says he found it already at the Mirage and pushed it.
- P4 old: Jessie asks why he would do that to a woman carrying an old grievance.
- P4 new: Eva asks why he would do that to a woman carrying an old grievance. Samuel answers with Raina's reason.

| Panel | Action | Lines |
|---|---|---|
| 1 | Eva delivers Isabella's exact message: she remembers Samuel's face and does not want him using hers again. | L0 Eva: "Isabella said not to use her again." |
| 2 | Samuel accepts the rebuke without pretending he merely repeated gossip. | L1 Samuel: "She's right." |
| 3 | Jessie asks whether he started the Merritt story. Samuel says he found it already at the Mirage and pushed it. | L2 Jessie: "Did you start the Merritt story?"<br>L3 Samuel: "No. I found it and pushed it." |
| 4 | Eva asks why he would do that to a woman carrying an old grievance. Samuel answers with Raina's reason. | L4 Eva: "Why?"<br>L5 Samuel: "Because Raina needed to know whether any name would make Brandon reveal something he shouldn't know." |

## SUN_S1E04_P13 — Route Notes

- Why: P4 quoted an older draft (Jessie asks who chose the names; Samuel answers 'Raina did'). Raina is already named in L0; Jessie's line is an accusation.

- P4 old: Jessie asks who selected the names. Samuel says Raina did.
- P4 new: Jessie looks up from the notebook and accuses him flatly. Samuel does not look away; he offers a different word and admits it is no kinder.

| Panel | Action | Lines |
|---|---|---|
| 1 | Outside the side room, Samuel opens a route notebook containing dates, names, settlement notes and marks beside places he visited. | (none) |
| 2 | Entries include Brannock, General Diaz, Merritt and the Surveyor, but the marks beside them differ. | L0 Samuel: "Raina collected identities with unfinished business and routes Brandon might cross." |
| 3 | Eva sees that the operation is mundane: roads, conversations, dates and human wounds rather than hidden technology. | L1 Eva: "Then you arrived first and made people expect him."<br>L2 Samuel: "When I could." |
| 4 | Jessie looks up from the notebook and accuses him flatly. Samuel does not look away; he offers a different word and admits it is no kinder. | L3 Jessie: "You turned communities into traps."<br>L4 Samuel: "Tests. That word does not make it kinder." |

## SUN_S1E04_P14 — Brannock and Diaz

- Why: Jessie asks "Diaz?" in P3; no action named her.

- P3 old: The Diaz note is different: Samuel visited Cinder Basin first, learned the unresolved succession problem and predicted Diaz's return.
- P3 new: Jessie points to the Diaz note. It is different: Samuel visited Cinder Basin first, learned the unresolved succession problem and predicted Diaz's return.

| Panel | Action | Lines |
|---|---|---|
| 1 | Eva points to Brannock first. Samuel's note shows a later date than the Last Drop incident. | L0 Eva: "Brannock?" |
| 2 | Samuel explains that Raina heard the Brannock story after it had already spread beyond the settlement. | L1 Samuel: "Not ours. Raina found Brandon because of that story." |
| 3 | Jessie points to the Diaz note. It is different: Samuel visited Cinder Basin first, learned the unresolved succession problem and predicted Diaz's return. | L2 Jessie: "Diaz?"<br>L3 Samuel: "That one was deliberate." |
| 4 | Eva realizes Cinder Basin was an experiment built in response to the accidental Last Drop case. | L4 Eva: "You built Cinder Basin after the accident gave you the idea."<br>L5 Samuel: "Raina had the idea. I knew how to place it." |

## SUN_S1E04_P15 — Surveyor and Merritt

- Why: Eva asks "Merritt?" in P2; no action named her.

- P2 old: The Merritt entry includes a source note predating Samuel's visit: a traveler from the Mirage who mentioned a man on the road resembling the missing Merritt.
- P2 new: Eva points to the Merritt entry. It carries a source note predating Samuel's visit: a traveler from the Mirage who mentioned a man on the road resembling the missing Merritt.

| Panel | Action | Lines |
|---|---|---|
| 1 | Samuel points to the Surveyor entry and admits he gave Ray Brandon's description and expected arrival window. | L0 Jessie: "The Surveyor was yours."<br>L1 Samuel: "Mine and Raina's." |
| 2 | Eva points to the Merritt entry. It carries a source note predating Samuel's visit: a traveler from the Mirage who mentioned a man on the road resembling the missing Merritt. | L2 Eva: "Merritt?" |
| 3 | Samuel explains that he went to Isabella because the resemblance story already existed and seemed useful to Raina's theory. | L3 Samuel: "Already a story before I got there." |
| 4 | Jessie closes the notebook halfway when she understands what that means. | L4 Jessie: "Then your operation didn't create the pattern."<br>L5 Samuel: "It created some of the encounters. That is not the same thing." |

## SUN_S1E04_P17 — Raina Arrives

- Why: Brandon's 'Catch what?' sits in P2 but only P4 named him.

- P2 old: She sees Samuel's notebook open in Eva's hands and knows the conversation has already happened.
- P2 new: She sees Samuel's notebook open in Eva's hands, knows the conversation has already happened and speaks to Brandon. He asks what she expected to catch.

| Panel | Action | Lines |
|---|---|---|
| 1 | Raina enters the public room from the opposite door carrying dust and road fatigue, not dramatic menace. | (none) |
| 2 | She sees Samuel's notebook open in Eva's hands, knows the conversation has already happened and speaks to Brandon. He asks what she expected to catch. | L0 Raina: "I thought one of the names would catch."<br>L1 Brandon: "Catch what?"<br>L2 Raina: "Something you knew. A place, a person, a lie you'd practiced." |
| 3 | Ray remains at the table, furious to learn his grievance was selected as leverage. | L3 Ray: "You used me to test him."<br>L4 Raina: "I did." |
| 4 | Brandon looks from Samuel to Raina and finally has a human explanation for at least part of the road behind him. | (none) |

## SUN_S1E04_P18 — Raina's Method

- Why: P3 narrated Raina's method while the panel's lines are Eva's challenge and Raina's defense.

- P3 old: She then gathered unresolved names with superficial or reported resemblance and sent Samuel ahead to create controlled confrontations.
- P3 new: Eva sets Samuel's route notes over Raina's later entries: unresolved names, reported resemblances, Samuel sent ahead to stage each one. Raina defends the reasoning, not the result.

| Panel | Action | Lines |
|---|---|---|
| 1 | Raina lays her own earlier notebook beside Samuel's route notes. | (none) |
| 2 | Her first Brandon entry is dated after the Last Drop and records the Brannock story as a rumor she initially believed was evidence of an alias. | L0 Raina: "Brannock looked like the first crack in a false name."<br>L1 Brandon: "It was somebody mishearing Jessie."<br>L2 Raina: "I learned that later." |
| 3 | Eva sets Samuel's route notes over Raina's later entries: unresolved names, reported resemblances, Samuel sent ahead to stage each one. Raina defends the reasoning, not the result. | L3 Eva: "And instead of stopping, you built better tests."<br>L4 Raina: "I thought the mistake had pointed at a real lie by accident." |
| 4 | Brandon asks why failure did not end the experiment sooner. | L5 Brandon: "How many failures did you need before Brandon became possible?" |

## SUN_S1E04_P19 — Ray Was Not Evidence

- Why: P4 had Ray volunteer the release; Brandon asks first.

- P4 old: Ray tells Brandon he no longer has grounds to keep him at the table, but does not offer friendship or absolution.
- P4 new: Brandon asks Ray whether they are finished. Ray releases him from the table without offering friendship or absolution.

| Panel | Action | Lines |
|---|---|---|
| 1 | Ray takes his sealed letter back from the table and folds the route sketch away. | (none) |
| 2 | He tells Raina that learning Brandon is probably not the Surveyor does not make the manipulation harmless. | L0 Ray: "My dead were not evidence for your theory." |
| 3 | Raina apologizes without claiming necessity or success. | L1 Raina: "I don't have a good excuse."<br>L2 Ray: "Then don't give me one." |
| 4 | Brandon asks Ray whether they are finished. Ray releases him from the table without offering friendship or absolution. | L3 Brandon: "Are we finished?"<br>L4 Ray: "You and I are. The Surveyor and I are not." |

## SUN_S1E04_P20 — Did It Work

- Why: P4 skipped Brandon's question and Jessie's interjection.

- P4 old: She states the narrow conclusion she can defend: Brandon is the only name that has survived contact with the facts.
- P4 new: Brandon asks whether she believes him now. Raina gives only the narrow conclusion she can defend. Jessie cuts in dryly; Raina concedes.

| Panel | Action | Lines |
|---|---|---|
| 1 | The immediate conflict has cooled. The five stand around the abandoned prepared table while ordinary relay traffic resumes around them. | (none) |
| 2 | Brandon asks Raina whether any test produced knowledge only the assigned man should have. | L0 Brandon: "Did you learn anything?" |
| 3 | Raina reviews the names and cannot identify one. | L1 Raina: "None of the other names held up." |
| 4 | Brandon asks whether she believes him now. Raina gives only the narrow conclusion she can defend. Jessie cuts in dryly; Raina concedes. | L2 Brandon: "Do you believe me now?"<br>L3 Raina: "I believe Brandon is the only name that held up."<br>L4 Jessie: "You could have started there."<br>L5 Raina: "I know that now." |

## Unchanged story pages: final mapping

Actions and cast as in the data; mapping as in the earlier proposal.

| Page | P1 | P2 | P3 | P4 |
|---|---|---|---|---|
| SUN_S1E04_P02 | L0 | (none) | (none) | L1, L2, L3, L4 |
| SUN_S1E04_P05 | (none) | L0 | L1 | L2, L3, L4 |
| SUN_S1E04_P07 | (none) | L0, L1 | L2, L3 | L4, L5 |
| SUN_S1E04_P08 | L0 | L1 | (none) | L2, L3, L4 |
| SUN_S1E04_P16 | L0 | L1 | L2 | L3, L4 |
| SUN_S1E04_P21 | (none) | L0, L1, L2 | L3, L4 | L5 |
| SUN_S1E04_P22 | (none) | (none) | L0, L1 | L2, L3 |
