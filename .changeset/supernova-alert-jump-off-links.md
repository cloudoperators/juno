---
"@cloudoperators/juno-app-supernova": patch
---

Add `alertJumpOffLinks` appProp to enable dynamic jump-off links in alerts. Accepts an array of `{ label, url }` objects where the URL supports `{labels.xxx}` and `{annotations.xxx}` placeholders resolved per alert at render time.

Migrate all hardcoded SAP-specific URLs (Playbook, Logs, Perses, Perses Global, Plutono, SPC Ticket, Sentry, CloudOps, Report) out of `AlertLinks.tsx` into the `alertJumpOffLinks` config. Fix Docker setup to use the supernova-specific `entrypoint.sh` and `nginx.conf`, fix SPA routing, and fix `jq` env-var handling for JSON-typed fields.
