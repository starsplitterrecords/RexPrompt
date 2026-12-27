# Rex Fleet Academy: Between the Beacons

- Series ID: `rex-fleet-academy-between-beacons`
- Active issue: `rex-fleet-academy-between-beacons-i01`
- Production unit: `PAGE`
- Active source: empty `pages_base.json` plus `pages_i01.json` overlay
- Issue length: 24 production pages: 1 editor's letter and 23 story pages

This one-off explains corridor science, navigation, public beacons and the power that comes with control of safe movement. It does it through one day of instruction and one problem: nine ships carrying medicine stopped at a red light, and a town waited.

## Cast
- Desmond Creel, pilot, and Camille Dupree, navigator. They are the two students in all seven Academy courses.
- Inspector Joan Sasaki, Beacon Harmonics Authority, teaches this course. Each course has one teacher.
- Captain Lorna Beck, independent survey captain, who sells the maps she makes.
- The repair ship's technician and the map broker are roles without names.

Desmond's mother lives in the town that waited. He acts a little differently each time the town or the medicine comes up; nobody comments until it matters, and he says so on P23. The burned sensor lies by Sasaki's hand on P02, is explained on P16 and ends in Desmond's palm on P24.

## Canon carried by Issue 1
- Corridors are measured three-dimensional low-tension volumes, not ocean channels.
- The certified cross-section is approximately circular and normally about twice the beam of the largest ship the route is rated to carry.
- Ships stay near the surveyed spine between beacons; shortest safe is not always shortest geometric.
- Riding the Inversion is maintaining a workable relationship with the local inverse/reciprocal tension state.
- Green means measured/certified low-tension route state.
- Red means unsafe, unverified, or sensor failure; unknown defaults to red.
- Extreme tension can physically shatter a beacon.
- Historical chain: Sundering → corridor collapse → Shattering.
- Fleet and private surveyors use repeated passes, offset measurements, drift checks, vessel limits, timestamps and provenance.
- Private routes may be unmarked or privately marked. A marker is not BHA certification.
- Brokers may resell routes to legitimate or illegitimate customers and can profit by stripping age/provenance.
- Leaked BHA harmonic/diagnostic data can reveal why a beacon is red without restoring certification.
- Fleet power resembles King's-Road/Roman-road power: stewardship of movement is also structural political power.

## Color grammar
- Green — Verge dependence, civilian continuity, colony/ecology work such as Verdant Tides, and public routes.
- Blue/gold/white — Fleet/Crown stewardship.
- Bright red — Shards and fracture from the public network.
- Purple — survey craft.
- Subtle cyan — blockade runners, a hyper-attuned proto-Fleet echo.
- Yellow — maintenance, construction, geology and applied science.
- Dark purple/gold — Tempest at the margins.
- Deep crimson/gold — present-era Fleet-aligned Crimson protection; never collapse it visually into bright Shard red.

## Continuity
Present-day BHA is the **Beacon Harmonics Authority**. The historical Shattering package uses **Beacon Harmonization Authority** for its High-Era predecessor. Preserve the distinction.

## Pages
- P01 is the publisher's letter, a designed text page with no cast. Its lettering is exact page typography.
- P02–P24 are the story, ending on the sensor in Desmond's palm.
- The Verdant Tides, a green Verge freighter with an approved reference plate, is named in the panel text of P17 only.

## Cover production
- Chef-facing cover shelf: `covers.json`.
- Current cover recipe: `RFA_BB_I01_COVER`.
- Cover is registered separately in `data/shows.json` as a `COVER` production unit; the interior-page assembler path is unchanged.
- Issue 1 is the founding trade-dress cover. Its assembled recipe controls the selling image and establishes the recurring Between the Beacons masthead/trade-dress system.
- Before generating the founding cover, inspect the released Rex Fleet Issue 1 cover pixels as parent-family brand guidance only; do not copy its character montage or story composition.
- After the founding cover is explicitly approved, persist its exact pixels at `production/references/rex-fleet-academy-between-beacons/assets/covers/issue-01-cover-trade-dress.png` and activate the cover normalization file.
- Any later cover for this series must pixel-read that approved Issue 1 asset for masthead/trade-dress continuity while following its own issue-specific cover recipe for imagery.

### Academy cover doctrine
Between the Beacons cover identity is **transfer of knowledge made visually irresistible**. Default toward a college science/engineering lecture demonstration, laboratory experiment, simulation, practicum, or comparable Academy learning event in which the reader can see an expert helping the two students make a difficult feature of the world physically or conceptually visible. Infrastructure may establish consequence and scale, but should not displace the human act of learning as the cover's emotional center. Avoid professor-at-podium staging, generic cast lineups, textbook/infographic covers, invented equations, and decorative pseudo-science. Scientific visualization must remain faithful to established technical canon.
