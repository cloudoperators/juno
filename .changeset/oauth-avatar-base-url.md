---
"@cloudoperators/juno-oauth": major
---

Add optional `avatarBaseUrl` parameter to `oidcSession`, `tokenSession`, and `mockedSession`. The URL is threaded through to `parseIdTokenData` and used to construct `avatarUrl` in parsed token data. When omitted, `avatarUrl` fields are empty strings. This removes the hardcoded deployment-specific avatar service URL from the package source.
