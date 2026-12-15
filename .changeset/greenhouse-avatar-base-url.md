---
"@cloudoperators/juno-app-greenhouse": major
---

Add optional `avatarBaseUrl` app prop and thread it through `AuthProvider` to `oidcSession`, `tokenSession`, and `mockedSession`. Deployments must set this prop to restore avatar image URLs. When omitted, `avatarUrl` fields in parsed token data are empty strings.
