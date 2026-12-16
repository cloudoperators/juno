---
"@cloudoperators/juno-app-supernova": minor
---

Make alert jump-off links fully configurable. Removes hardcoded Prometheus, Email Owner, and Playbook link blocks from `AlertLinks.tsx` — all links are now driven by the `alertJumpOffLinks` app prop. Adds `{alert.xxx}` placeholder for root-level alert fields, `{xxx!}` raw injection modifier for values that must not be percent-encoded (e.g. `generatorURL` path+query suffix), `absoluteUrl` field for labels that already hold a full URL, and `mailto:` scheme support for pre-filled email links.
