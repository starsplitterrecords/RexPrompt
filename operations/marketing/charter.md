# Marketing and distribution charter (draft)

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
| Instagram | Not set up. Not used. | — |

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

- **Channel:** TikTok for now (Buffer channel "starsplittevisions"; the publisher has fixed the handle on TikTok). Instagram is not set up. YouTube is planned as the second channel (section 3); no YouTube post is drafted until the publisher connects it in Buffer.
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

## Publisher questions

Decided 2026-12-07: TikTok now, YouTube next, no Instagram; 8:00 pm Eastern; dark 4:5 panel slides; FoD as a three-panel carousel; captions show the vercel.app address; issue promos, panel carousels and label-track read-through videos. Each question below can be answered in one word.

1. **Charter.** "approve" or "change". *Recommend: approve.*
2. **Approval cadence.** "weekly" (one batch in chat each Monday covering the next seven days, approved by row) or "each" (every post separately). *Recommend: weekly.* FoD drafts still wait until the strip is live.
3. **Taglines.** May captions quote the site's series taglines exactly? "yes" or "no" (titles and link only). *Recommend: yes.*
4. **Hashtags.** "fixed" (three per post, set per series, as in the calendar) or "none". *Recommend: fixed.*
5. **Replies.** "you" (you handle all comments and DMs) or "drafts" (MKT drafts replies for your approval). *Recommend: you,* until volume makes drafts worth it.
6. **Analytics.** The Visions site has no visitor analytics installed. "add" (WEB enables Vercel Web Analytics; you merge) or "buffer" (Buffer post numbers only). *Recommend: add,* since the goal is site visits.
7. **YouTube channel name.** "same" (Star Splitter Visions, matching the one brand account) or give the name. *Recommend: same.*
8. **Read-through videos on YouTube.** "direct" (full video as a regular YouTube video you upload in YouTube Studio; MKT drafts title and description) or "shorts" (only cut-downs under the Shorts limit via Buffer). *Recommend: direct.*
9. **YouTube Shorts cadence.** "weekly" (one or two Shorts a week from issue promos and panel carousels) or "daily" (mirror every TikTok post, including the FoD strip as a slideshow video). *Recommend: weekly.*

Defaults that stand unless you say otherwise: Low Tide art is not used until you approve it by name; release-day posts for finished issues may be drafted ahead but are never queued before the issue is live and you approve the post.
