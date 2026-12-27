# Rex Fleet Academy: Physics of the Lattice

## Package identity

- Series ID: `rex-fleet-academy-physics-lattice`
- Formal title: **Rex Fleet Academy: Physics of the Lattice**
- Current show: `rex-fleet-academy-physics-lattice-i01`
- Issue 1: **The Shortest Path**
- Production unit: `PAGE`
- Base recipe file: `pages_base.json` (intentionally empty)
- Active Issue 1 overlay: `pages_i01.json`
- Package assembler config: `assembler.json` (`compactDialogue`, `compactContinuity`)
- Durable series metadata / lecture plan: `series.json`
- Active recipe IDs: `RFAPL_I01_P01`–`RFAPL_I01_P23`
- Current production frontier: `RFAPL_I01_P01`
- Released canon status: unreleased RexPrompt development; do not treat as StarSplitterVisions release canon.

## Series purpose

Physics of the Lattice is the science/instruction branch of Rex Fleet Academy. Each issue begins from a practical Academy question, makes the two students live with the consequences of the answer, and comes back to the same table with a better one. The comic teaches the invented physics through causal story rather than encyclopedia exposition.

The same two students run through all seven Academy courses: Desmond Creel, a pilot from the Verge who believes what he can see and feel, and Camille Dupree, a navigator from Meridian who believes the numbers and the map. Each course has one teacher. Joyce Amadi teaches this one. The course needs both students, because in Issue 1 each of them is wrong about where the road is.

## The map in Issue 1

Every page uses one map (`S_ShipAtRedBeacon` in `settings.json`):

- The ship is stopped facing the red beacon. The freighters and green beacons are behind it.
- The invisible mountain is straight ahead between them and reaches far to the right.
- The easy valley runs off to the ship's left, around the left end of the mountain, and curls back to the right along the far side.
- The drone ends up far over on the ship's right, beyond the mountain and still on the near side of the red line.
- Going straight at the drone means going over the mountain. The right way starts with a hard left turn, away from it.
- The printed chart wrongly shows the valley going right. Camille pencils in the real one.
- Space itself looks ordinary. The mountain and valley appear only on the paper chart or as Camille's light pencil line.

## Current physics boundary

Issue 1 compiles these established operating ideas into story:

- The Lattice is not presented as a separate magical dimension.
- A corridor is a geometric relationship / low-tension travel volume, not a fixed tunnel.
- Public corridors are centered on BHA beacon chains but the verified safe cross-section is broader than the centerline.
- Green means verified low tension.
- Red means unsafe or verification/sensor failure; operators do not treat an unresolved red segment as safe.
- Beacons verify the route; they do not create the underlying corridor.
- Navigators may ride an inverse-tension gradient inside the verified volume rather than rigidly following the beacon line.
- A route that is longer in ordinary coordinates can be shorter/easier in Lattice geometry.

Do not add a deeper explanation for why the Lattice exists or what ultimately caused the Sundering in Issue 1.

## Planned eight-issue teaching spine

1. **The Shortest Path** — corridor geometry, beacon volume, inverse tension, riding the inversion.
2. **Coherence** — why a route remains a single stable geometric solution and what happens when instruments begin to disagree.
3. **Tides** — slow changes in the local Lattice field; navigation through moving geometry.
4. **Echoes** — gravitic / signal persistence and the physical basis of Memory Wells.
5. **Drift** — evolving phase relationships, rendezvous failure, and why correct clocks can still lead to wrong meetings.
6. **The Mirrorfold** — multiple valid propagation paths, duplicated perception, and navigation without trusting sight.
7. **Fracture** — matter coupling to strained geometry; Fracture Blooms as physical records of field state.
8. **The Sundering** — Desmond and Camille apply the full course backward to the historical collapse. Mechanism may be increasingly understood; ultimate trigger remains unresolved.

Only Issue 1 is currently compiled into production recipes. Later issue titles are development architecture, not active page packages.

## Visual language

Fleet identity uses blue, white and restrained gold. Green is only for beacons on measured, easy road; red is for a road that's bad or can't be measured. Show the Lattice with paper, a pencil line, a rolling drone, a shaking stick and the way the ship moves. Real daylight, white gutters and white caption boxes. No glowing energy, portals or textbook diagrams.

## Production boundary

This package uses the existing RexPrompt assembler contract without an assembler change. It follows the current Rex Fleet Academy package convention: an empty `pages_base.json`, issue material layered through `pages_i01.json`, compact dialogue/continuity set in `assembler.json`, and durable line/lecture metadata in `series.json`. Reusable production information lives in the local shelves; page-specific action, dialogue, panel plans, continuity, and direction live in the issue overlay.

There is no approved image baseline for this series at initialization. Image generation should establish a series-specific visual baseline before an approved production frontier advances.
