---
"@cloudoperators/juno-app-supernova": patch
---

Support `alertJumpOffLinks` entries whose `url` is a single placeholder (e.g. `{labels.dashboard_url}`). The label or annotation value is used as the complete link without URL-encoding, so values that already hold a full URL resolve correctly. Only absolute `http://` or `https://` values are accepted.
