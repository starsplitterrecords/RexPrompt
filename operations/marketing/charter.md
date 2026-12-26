# Marketing and distribution charter

Ledger: OPS-0017. Owner: MKT, reporting to COS. Status: **draft for publisher approval**. Until the publisher approves this charter, MKT drafts and plans only. Nothing is posted, scheduled or announced.

Drafted 2026-12-07 from StarSplitterVisions `sites/visions/src/content/`, `sites/visions/content/fod-release-schedule.json` and RexPrompt `production/CONTROL_BOARD.md` (snapshot 2026-12-06).

## 1. Goal and audience

**Goal:** bring readers to the free comics on star-splitter-visions.vercel.app and keep them coming back for new releases. Success means site visits and returning readers, not follower counts for their own sake.

**Audience:** adult readers of independent comics and webcomics. Each series has its own audience:

- The Forces of Darkness, LLC.: fantasy fans and office workers who like workplace satire. The daily strip is the main reason to come back each day.
- Rex Fleet: political science fiction and space opera readers.
- Vikings 2026!, Azure Reach, Stardust Station: readers of character-led workplace and ensemble comedy.
- Backyard Rockets: readers of hopeful, hands-on science fiction.

## 2. Voice

- American English. Concise, plain and factual. No hype, no superlatives, no "you won't believe," no countdown pressure.
- Never rewrite publisher-authored lines. Strip titles, issue titles, series taglines and site copy are quoted exactly, punctuation included (for example "The Forces of Darkness, LLC." keeps its comma and final period).
- The series is **Low Tide**. The old name is never used.
- No story summaries beyond what the site already says. Captions point to the work instead of explaining it.

## 3. Account and channels

One brand account, **Star Splitter Visions**, on every platform. There are no per-series accounts. All posting goes through **Buffer**, where the publisher's accounts are already linked.

| Platform | Purpose | Image format |
|---|---|---|
| TikTok (photo mode and video) | Current channel: daily FoD strip carousel, issue promos, panel carousels, full-issue read-through videos. | Panel carousels use dark 4:5 slides (section 4a). Videos are vertical 1080×1920. Never crop into the art to fill the frame. |
| YouTube (planned) | Second channel once the publisher connects it in Buffer. Shorts: vertical promos and carousel-style clips (a carousel becomes a slideshow video of the same unaltered panels). Long-form: the full-issue read-through videos. | Vertical 1080×1920. Read-throughs run 7+ minutes, too long for Shorts, so they go up as regular videos. Buffer's YouTube support is built for Shorts, so the publisher uploads long-form directly in YouTube Studio; MKT drafts title, description and credits. |
| Instagram | Approved 2026-12-25. Posts run December 28 to January 14 (see the decisions at the end). | Panel carousels on dark 4:5 slides, at most five slides a post. |

Source aspects:

- Comic pages: 2:3 portrait.
- Covers: 5:8 portrait.
- FoD daily strips: 1774 x 887 (2:1 landscape), three panels. The site also publishes each panel as its own file (`strip-NNN-panel-1..3.png`). If the panels are equal thirds they are about 2:3 portrait. This must be checked on the actual files before the first post.

**Art is never cropped, recolored, re-lettered, filtered or overlaid with text.** The only change allowed is placing the unaltered image on a plain padded canvas, and only after the publisher approves the padding style once (see questions).

## 4. What may be posted

All of the following must come from the **live public site** (star-splitter-visions.vercel.app), not from RexPrompt production folders:

1. **Released pages and issues** already on the site: Rex Fleet Issue 01, Vikings 2026! Issue 01, Azure Reach Issue 01, Stardust Station Issue 01 and Backyard Rockets Issues 01–02 (Combined Edition).
2. **The daily Forces of Darkness, LLC. strip, on or after its release day.** Before queueing a strip, check that it is live on the site. Strip images reach the site only on their release date (`fod-release-schedule.json`; Eastern dates), so a strip is posted only after it is public.
3. **Covers of released issues** as they appear on the site.
4. **Other publisher-approved images**, each approved by name for marketing use.
5. **Behind-the-scenes material** only when the publisher approves the specific item.

## 4a. Post formats (publisher decisions, 2026-12-07)

- **Issue promos:** single-image promotional posts for issues (covers and key art), released issues only.
- **Panel carousels:** released pages are cut into panels at the gutters, one panel per slide, unaltered art centered on a dark 1080×1350 (4:5) slide.
- **Wide panels** (wider than 2:1): keep whole when there is no lettering (establishing shots); split into two slides, left then right, when there are balloons. The split falls in a gap between balloons, never through one.
- Each carousel is previewed for the publisher before it is queued.

## 4b. Channels and timing (publisher decisions, 2026-12-07)

- **Channel (Instagram added 2026-12-25; see the end):** TikTok for now (Buffer channel "starsplittevisions"; the publisher has fixed the handle on TikTok). Instagram is not set up. YouTube is planned as the second channel (section 3); no YouTube post is drafted until the publisher connects it in Buffer.
- **Music videos:** full-issue read-throughs set to label tracks. Vikings 2026!: "South-North-South-West". Rex Fleet: Phase Redux, "Sail West". Azure Reach: Jeff Hines, "Sail West". Each video is previewed by the publisher before any draft is made.
- **Vikings 2026! Issue 01** was re-released as 18 pages (formerly 26). Only pages 1–18 are used; anything made from the 26-page edition is void.
- **Time:** posts go out at 8:00 pm Eastern.
- **Daily strip:** the daily FoD release step saves that evening's TikTok draft (three-panel carousel) once the strip is live. Drafts never publish on their own.
- **Image host:** https://star-splitter-visions.vercel.app. visions.starsplitter.com is not set up; captions show the vercel.app address.

## 5. What is never posted

- Anything that is not yet released on the site, even if it is complete and approved for production. This includes Azure Reach Issue 02, Rex Fleet Issues 03–04, Vikings 2026! Issues 02 and 04, FoD strips before their release date, and FoD Volume 02.
- Anything under RexPrompt `production/drafts/`, reference images, work-order packages, or image-system outputs.
- Spoilers for unreleased story: plot, characters, reveals, or descriptions of unreleased pages or strips.
- Unapproved art of any kind, including variants, rejects and generated test images.
- Release dates the publisher has not announced. MKT never states or hints when something unreleased will come out.
- Coming-soon series art (Low Tide, Sunforge Outlaw, Division Threshold) until the publisher approves it for marketing. Cover art on the site does not count as approval.

## 6. Approval workflow

1. **Draft.** MKT adds each post to the month's calendar file (`operations/marketing/calendar-YYYY-MM.md`) with date, platforms, exact asset, caption, hashtags and status `draft — needs approval`.
2. **Publisher approves in chat.** Posts are sent in batches (proposed: one batch per week). The publisher approves, edits or rejects each post by row. Only the publisher's own message counts as approval. An agent's message never does.
3. **Queue in Buffer.** Approved posts only, each scheduled for the approved date and time. Before queueing, Claude confirms the asset is live on the site and the link resolves. If anything differs from what was approved (file, caption, date), the post goes back to step 2.
4. **Post and log.** After Buffer publishes, record the post in `operations/marketing/post-log.md` with date and time, platform, post URL, asset, caption as posted, and the approval reference (date of the publisher's message). The calendar row changes to `posted`.

Claude may create Buffer drafts for the publisher to review inside Buffer. Claude never uses "share now," never schedules an unapproved post, and never changes a scheduled post without fresh approval. Replies, DMs and comments are not answered on the brand's behalf without a separate approval rule.

If a released item is pulled from the site, its queued posts are removed from Buffer at once and the publisher is told.

## 7. Cadence

- About one post a day. The default is the day's FoD strip, posted after it is live.
- One or two catalog posts a week that point to a released first issue (cover or opening page) and rotate through the released series.
- New issue releases get one announcement post on release day, but only after the issue is live on the site and the publisher has approved the post.
- No posting on days the publisher marks as off.

## 8. Reviewing results

- Weekly, with the next week's approval batch: MKT reports what was posted, reach and engagement per post from Buffer analytics, and site referrals if site analytics are available.
- Monthly: a short summary to COS and the publisher covering what worked, what to change in cadence or format, and any channel to add or drop. MKT proposes changes; the publisher decides.
- Results are reported as numbers with their source, never as interpretation alone.

## 9. Ledger

Charter changes, each approval batch and each open question are tracked under OPS-0017 (or follow-up assignments) through `tools/ops_ledger.cjs`. Questions for the publisher are recorded as `publisher` blocks, so the dashboard queue holds them.

## Publisher decisions (2026-12-07)

Decided 2026-12-07: TikTok now, YouTube next, no Instagram; 8:00 pm Eastern; dark 4:5 panel slides; FoD as a three-panel carousel; captions show the vercel.app address; issue promos, panel carousels and label-track read-through videos.

Check-in 2026-12-07 (operations/checkins/2026-12-07.md, Q40–Q48), all as recommended:

1. Charter approved.
2. Approval cadence: weekly batch each Monday for the next seven days, approved by row. FoD drafts still wait until the strip is live.
3. Captions may quote the site's series taglines exactly.
4. Hashtags: three fixed per series.
5. The publisher handles all comments and DMs.
6. Analytics: WEB adds Vercel Web Analytics (publisher merges and enables it in Vercel).
7. YouTube channel name: Star Splitter Visions.
8. Full read-through videos go up as regular YouTube videos the publisher uploads in YouTube Studio; MKT drafts title and description.
9. YouTube Shorts: weekly (one or two a week from promos and carousels).

Label tracks are not registered with a content-ID service (publisher, 2026-12-07).

Ended 2026-12-25 (see below). On hold (publisher, 2026-12-07): no TikTok posting or drafting until the publisher resumes it, probably the weekend of December 12-13.

## Publisher decisions (2026-12-25)

These replace anything above that disagrees with them.

- **Instagram:** Craig sets up the account and posts from a browser, starting December 28. The publisher handles the email, phone, password, codes and terms.
- **Carousels:** no more than four or five slides, so about one comic page a post.
- **First run on both sites, December 28 to January 14:** at 12:00 pm Eastern, one short scene, rotating daily through Rex Fleet 1, Vikings 2026! 1 and Stardust Station 1. At 8:00 pm Eastern, that day's Forces of Darkness strip. Each noon scene has to make sense to someone who has never seen the series (publisher, 2026-12-26). The slides, captions and schedule are in the IMG exchange, `out/social-rotation__2026-12-28.md`. Around January 18, compare saves, shares and follows by series and set the next round.
- **Forces of Darkness:** each strip still posts only after it is live on the site.
- **TikTok:** the hold is over (OPS-0122). Craig posts the same schedule there from December 28, in the browser. Buffer isn't used for this run, so nothing posts twice.

## Publisher decisions (2026-12-26)

- **Release calendar:** the publisher asked for one color-coded calendar of every series, kept up by an agent. MKT keeps it current. The data, the page and the steps are in `operations/marketing/release-calendar/`.
- **Marks:** filled means the unit is finished; outlined means it isn't ready yet.
- **Working plan:** the website is the main release platform, and issues come out whole. Each series releases one issue a month: Division Threshold from January, Stardust Station, Vikings and Rex Fleet from February, Echoes from March, and the rest after that. Issue 1s can also go on Itch and similar sites. The noon rotation replaced the one-story-at-a-time plan the same day; Division Threshold 1 joins it on January 26. Each release and each new round of posts still needs its own approval.
