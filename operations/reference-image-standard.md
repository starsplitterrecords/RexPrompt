# Reference image standard

CAN owns reference images. It writes the reference prompts, the publisher has IMG make them, and CAN reviews what comes back against the prompt, the shelf description and this standard. Only images that pass are registered in the Reference Keeper (`production/references/reference-keeper-manifest.json`, via the keeper contract).

## Character sheets

Publisher, 2026-12-10: "the acting needs to be dictated by the page, not the reference. the front view and side views should be straight on at eye level."

- **Views:** a full-body front view and a full-body side view (profile), both straight on at eye level, plus a head close-up from the front and in profile. Nothing else.
- **Pose:** neutral standing, arms relaxed at the sides, neutral expression. No acting poses, gestures, props in use, dramatic angles or foreshortening. The page gives the acting; the sheet only fixes identity.
- **Content:** face, hair, build, skin tone, costume and the character's permanent items (insignia, prosthetics, a watch they always wear).
- **Background:** plain neutral. Name label only; no other text.
- **Style and size:** the series' current approved page style; 1536 × 1024 landscape.

## Canon crops come first

Publisher, 2026-12-10: "the image references for the core are coming out badly. they should consistent with previous cannon... I think we need to use images clipped from the previous generations, even if the style is different."

- Every reference request sends IMG 2–4 crops from released pages (first choice) or approved drafts showing that setting or character, together with the prompt. The prompt opens: "Match the attached canon crops for architecture, layout, materials and color; render in the current <series> page style."
- Where shelf text contradicts canon, canon wins (apart from the publisher's prop rules and later publisher decisions), and CAN proposes a text fix.
- A setting or character with no canon image is marked prompt-only.

## Setting references

The publisher likes the format (2026-12-10).

- One establishing image per setting, in the series' current approved page style, with people going about their business for scale.
- Each prompt carries the setting's signature: materials, light, scale, landmark and texture of use.
- No readable text or symbols. Keep banners, holographic or glowing displays, paper records and signs to a minimum (`operations/img-rules.md`, `operations/writing-standards.md`).
- 1536 × 1024 landscape, or 1024 × 1536 portrait for tall places; state the size.

## Review (CAN)

- Check each returned image against its prompt, its shelf description, this standard, and released and approved pages of the series.
- Verdicts are PASS, FIX (with the exact correction) or REDO. Only PASS images are registered.
