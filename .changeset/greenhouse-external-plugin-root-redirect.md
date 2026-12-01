---
"@cloudoperators/create-greenhouse-plugin": patch
---

fix(dockerfile): serve index.js at root path with CORS headers so the Greenhouse exposed service URL loads the plugin bundle cross-origin
