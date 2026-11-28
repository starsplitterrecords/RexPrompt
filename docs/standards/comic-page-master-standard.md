# Comic page master standard

For ordinary interior portrait comics the documented target is **2400 × 3840 pixels**, **5:8**, **sRGB**, **lossless PNG** master. Verify any distinct live cover/spread/print specification separately. Check source image decode, native detail, lettering safety, physical print PPI, aspect and color. Pixel upscaling is not restoration or true regeneration. Never mutate approved source image bytes merely to satisfy export geometry.

## Draft versus master in RexPrompt

Publisher decision, 2026-11-28: a good approved draft may be any size; an approved master must meet this standard exactly. The states (approved draft, master candidate, needs colour profile, approved master) are defined in `production/approval-policy.json` → `masterPolicy`. Approved masters are recorded in `production/masters/manifest.json`. Run `node tools/master_status.cjs` for the current breakdown; the production dashboard shows it per issue.
