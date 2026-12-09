---
"@cloudoperators/juno-app-supernova": patch
---

Add `alertJumpOffLinks` appProp to enable dynamic jump-off links in alerts. Accepts an array of `{ label, url }` objects where the URL supports `{labels.xxx}` and `{annotations.xxx}` placeholders resolved per alert at render time.
