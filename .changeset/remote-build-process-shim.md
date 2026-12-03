---
"@cloudoperators/juno-app-template": patch
"@cloudoperators/create-greenhouse-plugin": patch
---

Fix `process is not defined` in the `build:remote` bundle: define `process.env.NODE_ENV` so bundled deps take their production branch, and shim a `process` global for the browser.
