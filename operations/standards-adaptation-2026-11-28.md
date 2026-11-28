# Adapting the source standards, 2026-11-28

The publisher supplied eight operating documents, now stored verbatim in `docs/standards/source/`. They were written for ChatGPT working contexts and predate today's organizational decisions. This note lists where they conflict with current direction. Nothing has been changed in them; items 1–4 need a publisher decision before the adapted versions replace the reconstructed summaries in `docs/skills/`.

| Document | Used by |
|---|---|
| `collaboration-continuity.md` | Every agent |
| `comic-production-continuity.md` | The image system (generation); QA (evaluation standard) |
| `rexprompt-development.md` | WR (compilation); the publisher (writing) |
| `rexprompt-data-sanitization.md` | CAN |
| `visions-release.md` | WEB |
| `comic-page-master-standard.md` | The image system (master geometry); QA (technical checks) |
| `comic-issue-production-mastering.md` | QA and WEB (issue audit, assembly, delivery) |
| `grade-image-series.md` | Color finishing, when an issue is mastered |

## Conflicts that need a decision

Decided 2026-11-28: item 1 is **Option B**; items 2 and 3 are **yes**; the adapted versions are in `docs/skills/`. Item 4: a good approved draft may be any size, but an approved master must meet the master standard exactly; see `production/approval-policy.json` → `masterPolicy`.

1. **Who writes.** `rexprompt-development.md` gives the assistant writing authority: Ingest fills gaps ("the less complete the source is as drama, the more writing authority you may use"), Extend writes the continuation, and Enhance edits the unreleased sequence. Today's direction is that creative development belongs to the publisher and WR compiles only.
   - **Option A:** Claude compiles only; dramatic writing stays with the publisher.
   - **Option B:** Claude may draft or propose (gap-filling, continuations, Enhance notes) for publisher approval, and compiles only what is approved.

2. **Notion.** Sanitization step 5 compares identity-level material against Notion, and the development document lists Notion as a storage boundary. Notion is now walled off.
   - **Proposed:** compare against released Visions canon and approved current production; when a decision needs Notion, ask the publisher to supply the document.

3. **Validators.** Sanitization step 8 says to "update validators/assemblers so sanitized structure is required and repeated scaffolding cannot return". That produced many of the per-series guards retired on 2026-11-28. The development document already forbids narrative validators.
   - **Proposed:** remove step 8 and rely on the weekly audit and on-demand tools.

4. **The master approval gate.** `comic-page-master-standard.md` requires every interior page to be a 2400 × 3840, 5:8, sRGB PNG before it is approved. Of 289 approved drafts, 90 meet that; most Rex Fleet and Vikings pages are about 992 × 1586. On 2026-11-28 the publisher accepted web quality for current releases. The mastering document adds that an upscaled 992 × 1586 page is an "enhanced derivative", never a native master.
   - **Option A:** the gate applies to new approvals from now on (the image system delivers 2400 × 3840 masters); existing approved pages stay as they are for web and are labeled non-native.
   - **Option B:** the gate is deferred along with print; resolution is recorded, not enforced.

## Adjustments that follow from current decisions (no new decision needed)

5. **Image production runs in a separate system.** The generation parts of `comic-production-continuity.md` (visual reference gate, generation direction, repair) govern the image system. For Claude Code, its Post-Generation Audit, Defect Classification, Issue-Level Review and False-Pass Prevention sections are the QA evaluation standard (OPS-0007).

6. **Pixel readback in Claude Code.** The Actions artifact bridge exists because ChatGPT cannot read repository binaries. Claude Code reads the approved image files directly from a clone and inspects their pixels, which satisfies the Mandatory Pixel Readback Rule. The bridge remains the route for the image system.

7. **Releases.** `visions-release.md` step 9 merges to `main`. Under the merge rule, a release merge needs the publisher's authorization recorded in the ledger. Step 10 verifies the public site; this cloud environment cannot reach the public site, so verification uses the build output and the release audit, and the publisher confirms the live site.

8. **Two continuity documents.** The stricter version, with the Mandatory Pixel Readback Rule, is stored. The other version is identical apart from that rule, so nothing is lost. This settles open decision 6 from the knowledge transfer.

9. **Mastering quality gates.** The eight gates in `comic-issue-production-mastering.md` (inventory, continuity, lettering, artwork, technical, assembly, provenance, persistence) become the definition of "mastered" in the evidence register. `tools/qa_technical_checks.py` covers the technical gate and part of inventory. Lettering requires human verification, so QA's lettering notes are a first pass for the publisher.

10. **Bundled scripts not supplied.** The mastering and grading documents bundle `audit_issue.py`, `assemble_issue.py`, `series_color.py` and reference files that are not in this repository. RexPrompt's own `tools/issue_mastering_session.py` and `tools/render_mastering_grade_proof.py` cover audit and grade proofs. Resolved 2026-11-28: a reconstructed grading engine is integrated as `tools/series_color.py` with the RexPrompt adapter `tools/grade_issue_masters.py`; the reconstructed audit/assembly scripts were not adopted because existing tools cover them.

11. **Print geometry.** The working print profile in `production/mastering/publication-profiles.json` (6.625 × 10.25 in trim with bleed at 300 DPI, 2063 × 3150 px) is not 5:8. Print derivatives would crop or extend from the 2400 × 3840 master. This matters only when print resumes.

12. **Still missing.** The "Sequential Comic Production" skill, referenced by the continuity document, was not supplied. It governs which unit the image system produces next, so Claude Code does not need it.
