# Adapting the source standards, 2026-11-28

The publisher supplied five operating documents, now stored verbatim in `docs/standards/source/`. They were written for ChatGPT working contexts and predate today's organizational decisions. This note lists where they conflict with current direction. Nothing has been changed in them; each item needs a publisher decision before the adapted versions replace the reconstructed summaries in `docs/skills/`.

| Document | Used by |
|---|---|
| `collaboration-continuity.md` | Every agent |
| `comic-production-continuity.md` | The image system (generation); QA (evaluation standard) |
| `rexprompt-development.md` | WR (compilation); the publisher (writing) |
| `rexprompt-data-sanitization.md` | CAN |
| `visions-release.md` | WEB |

## Conflicts that need a decision

1. **Who writes.** `rexprompt-development.md` gives the assistant writing authority: Ingest fills gaps ("the less complete the source is as drama, the more writing authority you may use"), Extend writes the continuation, and Enhance edits the unreleased sequence. Today's direction is that creative development belongs to the publisher and WR compiles only.
   - **Option A:** Claude compiles only; dramatic writing stays with the publisher.
   - **Option B:** Claude may draft or propose (gap-filling, continuations, Enhance notes) for publisher approval, and compiles only what is approved.

2. **Notion.** Sanitization step 5 compares identity-level material against Notion, and the development document lists Notion as a storage boundary. Notion is now walled off.
   - **Proposed:** compare against released Visions canon and approved current production; when a decision needs Notion, ask the publisher to supply the document.

3. **Validators.** Sanitization step 8 says to "update validators/assemblers so sanitized structure is required and repeated scaffolding cannot return". That produced many of the per-series guards retired on 2026-11-28. The development document already forbids narrative validators.
   - **Proposed:** remove step 8 and rely on the weekly audit and on-demand tools.

## Adjustments that follow from current decisions (no new decision needed)

4. **Image production runs in a separate system.** The generation parts of `comic-production-continuity.md` (visual reference gate, generation direction, repair) govern the image system. For Claude Code, its Post-Generation Audit, Defect Classification, Issue-Level Review and False-Pass Prevention sections are the QA evaluation standard (OPS-0007).

5. **Pixel readback in Claude Code.** The Actions artifact bridge exists because ChatGPT cannot read repository binaries. Claude Code reads the approved image files directly from a clone and inspects their pixels, which satisfies the Mandatory Pixel Readback Rule. The bridge remains the route for the image system.

6. **Releases.** `visions-release.md` step 9 merges to `main`. Under the merge rule, a release merge needs the publisher's authorization recorded in the ledger. Step 10 verifies the public site; this cloud environment cannot reach the public site, so verification uses the build output and the release audit, and the publisher confirms the live site.

7. **Two continuity documents.** The stricter version, with the Mandatory Pixel Readback Rule, is stored. The other version is identical apart from that rule, so nothing is lost. This settles open decision 6 from the knowledge transfer.

8. **Still missing.** The "Sequential Comic Production" skill, referenced by the continuity document, was not supplied. It governs which unit the image system produces next, so Claude Code does not need it.
