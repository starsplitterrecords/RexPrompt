# Release calendar

The publisher's color-coded calendar of site releases and social posts. **MKT keeps it current** (publisher, 2026-12-26). COS checks MKT's edit, republishes the page and merges the change.

- Page: https://claude.ai/artifact/9iBeEWvNM5th8xdnW7mWXP (private to the publisher)
- Artifact slug: `46892984-e23b-4812-9379-437d90945c96`
- `calendar.json` holds every date and status. `index.html` only draws it. A routine update changes `calendar.json` alone.

## What the marks mean

- **Filled (`"ready": true`)**: the pages are finished. `node tools/issue_readiness.cjs report` shows every page approved and no page waiting on a fix.
- **Outlined (`"ready": false`)**: anything else.
- `"status": "set"` only when the publisher has approved that release or round of posts. `"planned"` is a date in the working plan. The publisher set the monthly plan on 2026-12-26 and still approves each release. An agent never changes a date to set on its own. `setThrough` is the last day up to which everything is set.

## The monthly plan (publisher, 2026-12-26)

- Each series releases one whole issue a month on its own day. New series join over the year, and there are never more than two new issues in a week.
- Division Threshold, Echoes, Low Tide and Sunforge must look the same all the way through, so each season is drawn in one run. If a better image model arrives before a season's run starts, its early issues are redrawn to match.
- Backyard Rockets and Azure Reach follow Division Threshold, because their first two issues were drawn early (publisher, 2026-12-26). Backyard Rockets 1 and 2 come back as updated editions.
- The chart lists the series by the date of their first release on it. The page sorts them itself.
- The other series can improve as they go. Draw each issue about a month before it comes out, not earlier.
- Give an entry `needs` only when it is close. The page lists those under "What the next issues need".

## The daily check

It runs after the morning Forces of Darkness release.

1. COS gives MKT the current readiness report, the site's released issues, the strip schedule, Craig's posting log and any new publisher decisions.
2. MKT compares them with `calendar.json` and corrects `ready`, `needs`, `undated`, `gaps`, page counts and dates that were missed or moved. If a planned issue won't be ready, MKT proposes a new date and says why, and COS tells the publisher.
3. The noon posts rotate through the series, one short scene a day. `every` is the number of days between one series' posts. No two series share a day and no day is skipped. Only issues already on the site can join.
4. MKT changes `updated` only when something else changed. Nothing new means no edit, no republish and no message.
5. COS reviews the diff, checks that the JSON parses and the page draws, republishes both files to the same artifact, and merges.
6. COS tells the publisher only about a moved date, a missed post or a gap coming up in the next two weeks.

Finished issues are packed on the site ahead of time and stay hidden until their release dates (publisher, 2026-12-29). The daily release puts out whatever is due. To hold one, move its date here and in the site's `content/issue-release-plan.json`.

The calendar is a plan. A date on it doesn't approve a release or a post; the publisher still approves each one. The page names unreleased issues, so it isn't shared outside.
