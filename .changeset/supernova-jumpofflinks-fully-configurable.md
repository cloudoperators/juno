---
"@cloudoperators/juno-app-supernova": minor
---

Make alert jump-off links fully configurable. Removes hardcoded Prometheus, Email Owner, and Playbook link blocks from `AlertLinks.tsx` — all links are now driven by the `alertJumpOffLinks` app prop. Adds `{alert.xxx}` placeholder for root-level alert fields, `{xxx!}` raw injection modifier for values that must not be percent-encoded (e.g. `generatorURL` path+query suffix), `absoluteUrl` field for labels that already hold a full URL, and `mailto:` scheme support for pre-filled email links.

**Migration note:** The three previously built-in links are no longer rendered automatically. If you relied on them, add equivalent entries to your `alertJumpOffLinks` prop:

```json
[
  {
    "label": "Prometheus",
    "url": "https://prometheus.example.com{alert.generatorURL!}",
    "absoluteUrl": "{alert.generatorURL}"
  },
  {
    "label": "Playbook",
    "url": "https://your-wiki.example.com/{labels.playbook}",
    "absoluteUrl": "{labels.playbook}"
  },
  {
    "label": "Email Owner",
    "url": "mailto:?subject={annotations.mail_subject}&body={annotations.mail_body}"
  }
]
```

Adjust the `url` templates to match your environment. Any entry whose placeholders cannot be resolved for a given alert is silently omitted for that alert.
