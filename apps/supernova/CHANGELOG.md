# @cloudoperators/juno-app-supernova

## 0.21.0

### Minor Changes

- 69913a0: Make alert jump-off links fully configurable. Removes hardcoded Prometheus, Email Owner, and Playbook link blocks from `AlertLinks.tsx` — all links are now driven by the `alertJumpOffLinks` app prop. Adds `{alert.xxx}` placeholder for root-level alert fields, `{xxx!}` raw injection modifier for values that must not be percent-encoded (e.g. `generatorURL` path+query suffix), `absoluteUrl` field for labels that already hold a full URL, and `mailto:` scheme support for pre-filled email links.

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

## 0.20.27

### Patch Changes

- Updated dependencies [37d3354]
  - @cloudoperators/juno-ui-components@9.13.1
  - @cloudoperators/juno-messages-provider@0.2.68

## 0.20.26

### Patch Changes

- 109acc0: Add `alertJumpOffLinks` appProp to enable dynamic jump-off links in alerts. Accepts an array of `{ label, url }` objects where the URL supports `{labels.xxx}` and `{annotations.xxx}` placeholders resolved per alert at render time.

  Migrate all hardcoded SAP-specific URLs (Playbook, Logs, Perses, Perses Global, Plutono, SPC Ticket, Sentry, CloudOps, Report) out of `AlertLinks.tsx` into the `alertJumpOffLinks` config. Fix Docker setup to use the supernova-specific `entrypoint.sh` and `nginx.conf`, fix SPA routing, and fix `jq` env-var handling for JSON-typed fields.

- Updated dependencies [3e27c76]
- Updated dependencies [3e27c76]
  - @cloudoperators/juno-ui-components@9.13.0
  - @cloudoperators/juno-messages-provider@0.2.67

## 0.20.25

### Patch Changes

- Updated dependencies [cdc657b]
  - @cloudoperators/juno-ui-components@9.12.0
  - @cloudoperators/juno-messages-provider@0.2.66

## 0.20.24

### Patch Changes

- Updated dependencies [c4f9f59]
- Updated dependencies [ca8b6a9]
- Updated dependencies [8af109e]
- Updated dependencies [6b269c1]
  - @cloudoperators/juno-ui-components@9.11.0
  - @cloudoperators/juno-messages-provider@0.2.65

## 0.20.23

### Patch Changes

- b552bb4: Show a 404 "Page Not Found" status for unmatched routes instead of a plain "Not found" string.
- Updated dependencies [b552bb4]
  - @cloudoperators/greenhouse-core@0.2.3

## 0.20.22

### Patch Changes

- Updated dependencies [858e274]
  - @cloudoperators/juno-ui-components@9.10.1
  - @cloudoperators/juno-messages-provider@0.2.64

## 0.20.21

### Patch Changes

- b3d8a3f: Build the TanStack router per mount so a plugin restores its sub-route when navigating away and back.
- 671b1f4: fix(supernova): remove stale module-level deduplication in fetchAlerts that caused alerts to be empty after switching apps on the demo domain
- Updated dependencies [6633d54]
- Updated dependencies [6633d54]
- Updated dependencies [c8bbbd8]
  - @cloudoperators/greenhouse-core@0.2.2
  - @cloudoperators/juno-messages-provider@0.2.63
  - @cloudoperators/juno-ui-components@9.10.0

## 0.20.20

### Patch Changes

- Updated dependencies [4afc2c5]
- Updated dependencies [b808e6b]
  - @cloudoperators/juno-url-state-provider@3.0.13
  - @cloudoperators/juno-ui-components@9.9.2
  - @cloudoperators/juno-messages-provider@0.2.62

## 0.20.19

### Patch Changes

- Updated dependencies [f109123]
  - @cloudoperators/juno-ui-components@9.9.1
  - @cloudoperators/juno-messages-provider@0.2.61

## 0.20.18

### Patch Changes

- Updated dependencies [485fd71]
  - @cloudoperators/greenhouse-core@0.2.1

## 0.20.17

### Patch Changes

- 46600d6: refactor(supernova): adopt the shared Greenhouse plugin contract

  `src/index.tsx` collapses to the two-line `export const plugin = createPlugin(App)` pattern — the hand-written `createRoot` / mount / unmount dance and the ad-hoc `MountOptions` type are gone. `src/types/index.d.ts` is a tiny `declare module { export const plugin: Plugin }` so the host's dynamic `await import(...)` is typed. `@cloudoperators/greenhouse-core` is now a runtime dependency. No behaviour change.

- Updated dependencies [68fc3fb]
- Updated dependencies [46600d6]
  - @cloudoperators/juno-ui-components@9.9.0
  - @cloudoperators/greenhouse-core@0.2.0
  - @cloudoperators/juno-messages-provider@0.2.60

## 0.20.16

### Patch Changes

- b148f33: fix(supernova): rebuild Docker image to fix CVE-2026-111497 (brotli-libs out-of-bounds write)
- Updated dependencies [d066076]
  - @cloudoperators/juno-ui-components@9.8.0
  - @cloudoperators/juno-messages-provider@0.2.59

## 0.20.15

### Patch Changes

- Updated dependencies [4c952c8]
- Updated dependencies [322b388]
- Updated dependencies [67e7695]
  - @cloudoperators/juno-ui-components@9.7.2
  - @cloudoperators/juno-messages-provider@0.2.58

## 0.20.14

### Patch Changes

- Updated dependencies [d72bd2f]
  - @cloudoperators/juno-ui-components@9.7.1
  - @cloudoperators/juno-messages-provider@0.2.57

## 0.20.13

### Patch Changes

- Updated dependencies [e103754]
- Updated dependencies [2c6a280]
  - @cloudoperators/juno-ui-components@9.7.0
  - @cloudoperators/juno-messages-provider@0.2.56

## 0.20.12

### Patch Changes

- 324f81a: feat(supernova): rename TabNavigation → TabBar
- Updated dependencies [b36e805]
- Updated dependencies [b7ef8b8]
- Updated dependencies [a455f60]
- Updated dependencies [324f81a]
  - @cloudoperators/juno-ui-components@9.6.0
  - @cloudoperators/juno-messages-provider@0.2.55

## 0.20.11

### Patch Changes

- 8e22aa1: Release packages that failed to publish due to invalid changeset flags

  These packages were version bumped in PR #2000 but failed to publish to npm due to invalid flags in the release script. This patch changeset ensures they will be properly published in the next release cycle with the corrected publish command.

- Updated dependencies [8e22aa1]
  - @cloudoperators/juno-messages-provider@0.2.54
  - @cloudoperators/juno-ui-components@9.5.1
  - @cloudoperators/juno-url-state-provider@3.0.12

## 0.20.10

### Patch Changes

- b2b81a2: chore(deps): upgrade multiple dependencies
  - @apollo/client: 4.2.12 → 4.3.0
  - @graphql-codegen/cli: 7.3.1 → 7.4.1
  - @tanstack/react-query: 5.102.8 → 5.103.1
  - @typescript-eslint/eslint-plugin: 8.69.0 → 8.70.0
  - @typescript-eslint/parser: 8.69.0 → 8.70.0
  - eslint: 10.9.1 → 10.10.0
  - typescript-eslint: 8.69.0 → 8.70.0
  - vite: 8.2.2 → 8.3.0
  - zod: 4.5.4 → 4.6.5

- 824aa2b: chore(deps): upgrade React, Storybook, and related dependencies
  - Upgrade React from 19.2.8 to 19.3.0
  - Upgrade react-dom from 19.2.8 to 19.3.0
  - Upgrade @types/react from 19.2.18 to 19.3.0
  - Upgrade @types/react-dom from 19.2.5 to 19.3.0
  - Upgrade Storybook packages from 10.5.10 to 10.6.0:
    - @storybook/addon-docs
    - @storybook/addon-links
    - @storybook/react-vite
    - storybook
    - eslint-plugin-storybook
  - Upgrade jsdom from 30.0.1 to 30.1.0

- Updated dependencies [b2b81a2]
- Updated dependencies [414e9f1]
- Updated dependencies [dd1c36c]
- Updated dependencies [fbdc3b9]
- Updated dependencies [703c792]
- Updated dependencies [824aa2b]
- Updated dependencies [51999d2]
  - @cloudoperators/juno-ui-components@9.5.0
  - @cloudoperators/juno-url-state-provider@3.0.11
  - @cloudoperators/juno-messages-provider@0.2.53

## 0.20.9

### Patch Changes

- 60fe4fc: Upgraded @tanstack/react-router to v1.170.36 and fixed error handling to accommodate the new ErrorComponentProps type where error is now typed as unknown instead of Error.
- Updated dependencies [8869803]
  - @cloudoperators/juno-ui-components@9.4.2
  - @cloudoperators/juno-messages-provider@0.2.52

## 0.20.8

### Patch Changes

- d9209cd: fix(heureka): correct numeric searchTerm URL param to string in search box
- Updated dependencies [1f68296]
- Updated dependencies [fe3f4e2]
  - @cloudoperators/juno-ui-components@9.4.1
  - @cloudoperators/juno-messages-provider@0.2.51

## 0.20.7

### Patch Changes

- Updated dependencies [fbdd98e]
- Updated dependencies [c295413]
- Updated dependencies [11f6bc0]
  - @cloudoperators/juno-ui-components@9.4.0
  - @cloudoperators/juno-messages-provider@0.2.50

## 0.20.6

### Patch Changes

- Updated dependencies [48dd344]
- Updated dependencies [004c31a]
- Updated dependencies [93b60e6]
- Updated dependencies [0a81007]
  - @cloudoperators/juno-ui-components@9.3.0
  - @cloudoperators/juno-messages-provider@0.2.49

## 0.20.5

### Patch Changes

- f2f7fde: Updated pnpm, storybook and override postcss
- Updated dependencies [9e069b7]
- Updated dependencies [0e59fc8]
- Updated dependencies [1830872]
- Updated dependencies [b736c03]
- Updated dependencies [cf79a1f]
- Updated dependencies [3a9760d]
  - @cloudoperators/juno-ui-components@9.2.0
  - @cloudoperators/juno-messages-provider@0.2.48

## 0.20.4

### Patch Changes

- Updated dependencies [9033fcd]
- Updated dependencies [aab4de3]
- Updated dependencies [21013be]
  - @cloudoperators/juno-ui-components@9.1.0
  - @cloudoperators/juno-messages-provider@0.2.47

## 0.20.3

### Patch Changes

- Updated dependencies [72b2ba6]
- Updated dependencies [f5ee711]
  - @cloudoperators/juno-ui-components@9.0.1
  - @cloudoperators/juno-messages-provider@0.2.46

## 0.20.2

### Patch Changes

- Updated dependencies [96ecfe1]
  - @cloudoperators/juno-ui-components@9.0.0
  - @cloudoperators/juno-messages-provider@0.2.45

## 0.20.1

### Patch Changes

- Updated dependencies [ba2d9ae]
- Updated dependencies [2a5c77e]
- Updated dependencies [b6f1f3b]
- Updated dependencies [2bc74cc]
- Updated dependencies [2bc74cc]
- Updated dependencies [84a6051]
- Updated dependencies [92319d7]
  - @cloudoperators/juno-ui-components@8.1.0
  - @cloudoperators/juno-messages-provider@0.2.44

## 0.20.0

### Minor Changes

- 110841c: Add Perses and PersesGlobal dashboard links to alert details

### Patch Changes

- Updated dependencies [1a99afb]
- Updated dependencies [0e1f1d6]
- Updated dependencies [d09aeff]
  - @cloudoperators/juno-ui-components@8.0.0
  - @cloudoperators/juno-messages-provider@0.2.43

## 0.19.34

### Patch Changes

- Updated dependencies [f401418]
  - @cloudoperators/juno-ui-components@7.0.0
  - @cloudoperators/juno-messages-provider@0.2.42

## 0.19.33

### Patch Changes

- 0e11c6e: Updated jsdom from 26.1.0 to 29.1.1 and updated Node.js engine requirement to >=20.19.0 to match jsdom's requirements.
- Updated dependencies [0e11c6e]
- Updated dependencies [374c671]
- Updated dependencies [44f2140]
- Updated dependencies [c29127f]
  - @cloudoperators/juno-url-state-provider@3.0.10
  - @cloudoperators/juno-messages-provider@0.2.41
  - @cloudoperators/juno-ui-components@6.5.0

## 0.19.32

### Patch Changes

- ed9353f: Update tanstack dependencies to latest version
- Updated dependencies [6ce5352]
- Updated dependencies [ed9353f]
- Updated dependencies [f1e2c7b]
- Updated dependencies [9eaed28]
- Updated dependencies [07a0bf8]
  - @cloudoperators/juno-ui-components@6.4.0
  - @cloudoperators/juno-messages-provider@0.2.40
  - @cloudoperators/juno-url-state-provider@3.0.9

## 0.19.31

### Patch Changes

- f0e8ddc: Upgraded Vite from 7.x to 8.0.10 and TypeScript from 5.x to 6.0.2 across all packages and apps.
- Updated dependencies [031af0b]
- Updated dependencies [f0e8ddc]
- Updated dependencies [377981a]
  - @cloudoperators/juno-ui-components@6.3.1
  - @cloudoperators/juno-url-state-provider@3.0.9
  - @cloudoperators/juno-messages-provider@0.2.39

## 0.19.30

### Patch Changes

- e69fd99: Improved the filter ComboBox dropdown behavior for large option sets by addressing how results are shown within the existing paginated list.
- Updated dependencies [9ea760e]
  - @cloudoperators/juno-ui-components@6.3.0
  - @cloudoperators/juno-messages-provider@0.2.38

## 0.19.29

### Patch Changes

- Updated dependencies [9bf3fcb]
  - @cloudoperators/juno-messages-provider@0.2.37

## 0.19.28

### Patch Changes

- Updated dependencies [98a250f]
  - @cloudoperators/juno-messages-provider@0.2.36

## 0.19.27

### Patch Changes

- Updated dependencies [c4a3574]
  - @cloudoperators/juno-messages-provider@0.2.35

## 0.19.26

### Patch Changes

- f7682fd: fix(supernova): filter combobox no longer cuts off values beyond position 100

## 0.19.25

### Patch Changes

- b4bc2c2: Fix high vulnerabilities related to transitive dependencies `picomatch` by upgrading root project dependencies and where not possible, locking `picomatch` at versions without vulnerabilities.
- Updated dependencies [078d641]
- Updated dependencies [b4bc2c2]
- Updated dependencies [f69e63e]
  - @cloudoperators/juno-ui-components@6.2.1
  - @cloudoperators/juno-messages-provider@0.2.34
  - @cloudoperators/juno-url-state-provider@3.0.8

## 0.19.24

### Patch Changes

- b7becbc: Resolves all CodeQL static analysis warnings to improve code quality, reliability, and maintainability. These fixes address potential bugs, redundant code, and anti-patterns detected by automated code scanning.
- e5deade: Optimize plugin loading with dynamic imports and improve navigation between plugins. Plugins now load on-demand instead of being bundled upfront, reducing initial bundle size by 66%. Added module caching to eliminate loading spinners on return visits. Fixed URL state pollution when switching between plugins using TanStack Router's remountDeps. Also filters plugins server-side to fetch only UI plugins.
- c8a6676: Removes unused variables, imports, functions, and classes identified by static code analysis to improve code quality and maintainability.
- Updated dependencies [b7becbc]
- Updated dependencies [51dfc1c]
- Updated dependencies [c8a6676]
- Updated dependencies [dac772c]
  - @cloudoperators/juno-ui-components@6.2.0
  - @cloudoperators/juno-messages-provider@0.2.33
  - @cloudoperators/juno-url-state-provider@3.0.7

## 0.19.23

### Patch Changes

- Updated dependencies [11eabd6]
  - @cloudoperators/juno-ui-components@6.1.3
  - @cloudoperators/juno-messages-provider@0.2.32

## 0.19.22

### Patch Changes

- Updated dependencies [68ba389]
  - @cloudoperators/juno-ui-components@6.1.2
  - @cloudoperators/juno-messages-provider@0.2.31

## 0.19.21

### Patch Changes

- Updated dependencies [aff8f05]
- Updated dependencies [6b26feb]
  - @cloudoperators/juno-ui-components@6.1.1
  - @cloudoperators/juno-messages-provider@0.2.30

## 0.19.20

### Patch Changes

- 359d33c: Makes route search validation Zod v4–ready (filter by prefix before parse) and upgrade zod to v4
- Updated dependencies [6246658]
- Updated dependencies [6a3c001]
- Updated dependencies [ce5ee1f]
- Updated dependencies [787458b]
  - @cloudoperators/juno-ui-components@6.1.0
  - @cloudoperators/juno-messages-provider@0.2.29

## 0.19.19

### Patch Changes

- 34716d7: Show default duration of correct format in alert silence creation dropdown.
- Updated dependencies [b886342]
- Updated dependencies [ccedd57]
- Updated dependencies [129754c]
  - @cloudoperators/juno-ui-components@6.0.0
  - @cloudoperators/juno-messages-provider@0.2.28

## 0.19.18

### Patch Changes

- Updated dependencies [8dbe8e1]
  - @cloudoperators/juno-ui-components@5.12.0
  - @cloudoperators/juno-messages-provider@0.2.27

## 0.19.17

### Patch Changes

- Updated dependencies [d73d9a2]
  - @cloudoperators/juno-ui-components@5.11.0
  - @cloudoperators/juno-messages-provider@0.2.26

## 0.19.16

### Patch Changes

- Updated dependencies [fbbe5ad]
  - @cloudoperators/juno-ui-components@5.10.0
  - @cloudoperators/juno-messages-provider@0.2.25

## 0.19.15

### Patch Changes

- Updated dependencies [3c0478b]
  - @cloudoperators/juno-ui-components@5.9.1
  - @cloudoperators/juno-messages-provider@0.2.24

## 0.19.14

### Patch Changes

- Updated dependencies [8ea0089]
  - @cloudoperators/juno-ui-components@5.9.0
  - @cloudoperators/juno-messages-provider@0.2.23

## 0.19.13

### Patch Changes

- 463d791: Call `decodeURIComponent` in order to unescape certain characters that were escaped by `URLSearchParams.toString()`.
- Updated dependencies [25a91ac]
  - @cloudoperators/juno-ui-components@5.8.2
  - @cloudoperators/juno-messages-provider@0.2.22

## 0.19.12

### Patch Changes

- 1bc71b6: Apply default "active" filter in /silences page.
- Updated dependencies [86e6188]
  - @cloudoperators/juno-ui-components@5.8.1
  - @cloudoperators/juno-messages-provider@0.2.21

## 0.19.11

### Patch Changes

- Updated dependencies [2125722]
- Updated dependencies [42ad17d]
  - @cloudoperators/juno-ui-components@5.8.0
  - @cloudoperators/juno-messages-provider@0.2.20

## 0.19.10

### Patch Changes

- f82caaa: - Removed `luxon` dependency.
  - Harmonized conflicting versions of dependencies.
- Updated dependencies [f82caaa]
  - @cloudoperators/juno-ui-components@5.7.1
  - @cloudoperators/juno-messages-provider@0.2.19

## 0.19.9

### Patch Changes

- 5931aab: - Update tanstack router to fix issue where the basepath would be overwritten while redirection.
  - Remove manual normalization part of legacy state to `undefined` that is no longer needed with latest version of the router.

## 0.19.8

### Patch Changes

- Updated dependencies [0cf6a97]
- Updated dependencies [d3f9442]
  - @cloudoperators/juno-ui-components@5.7.0
  - @cloudoperators/juno-messages-provider@0.2.18

## 0.19.7

### Patch Changes

- e53d025: Removed unused dependencies.
- Updated dependencies [e53d025]
  - @cloudoperators/juno-url-state-provider@3.0.7

## 0.19.6

### Patch Changes

- Updated dependencies [900b0be]
  - @cloudoperators/juno-ui-components@5.6.0
  - @cloudoperators/juno-messages-provider@0.2.17

## 0.19.5

### Patch Changes

- 061c843: - Selected alert in url state gets removed when panel closes.
  - Supernova now preserves the URL state of the currently opened page when navigating to another page and restores it back when that page is visited again.

## 0.19.4

### Patch Changes

- 071ad50: `org` url search param is retained in the URL as well as initialFilters are applied from the app props.
- Updated dependencies [071ad50]
  - @cloudoperators/juno-url-state-provider@3.0.6

## 0.19.3

### Patch Changes

- Updated dependencies [ee9a9ce]
- Updated dependencies [fe485e4]
- Updated dependencies [1ff669a]
  - @cloudoperators/juno-ui-components@5.5.0
  - @cloudoperators/juno-messages-provider@0.2.16

## 0.19.2

### Patch Changes

- Updated dependencies [55014f5]
  - @cloudoperators/juno-ui-components@5.4.0
  - @cloudoperators/juno-messages-provider@0.2.15

## 0.19.1

### Patch Changes

- 9e9669f: Combine initial filters from appProps with fitlers from the url state.
- Updated dependencies [1020d89]
  - @cloudoperators/juno-ui-components@5.3.0
  - @cloudoperators/juno-messages-provider@0.2.14

## 0.19.0

### Minor Changes

- 8a44efa: Supernova old url state is now converted to new URL state and for other apps tanstack router dependencies are updated.

### Patch Changes

- Updated dependencies [b7fe310]
  - @cloudoperators/juno-ui-components@5.2.0
  - @cloudoperators/juno-messages-provider@0.2.13

## 0.18.0

### Minor Changes

- 3589b0c: All apps support client side routing using tanstack router.

## 0.17.9

### Patch Changes

- a87c074: feat(supernova): support absolute urls in playbook links
  - @cloudoperators/juno-messages-provider@0.2.12
  - @cloudoperators/juno-ui-components@5.1.1
  - @cloudoperators/juno-url-state-provider@3.0.5

## 0.17.8

### Patch Changes

- Updated dependencies [92a17f7]
  - @cloudoperators/juno-ui-components@5.1.1
  - @cloudoperators/juno-messages-provider@0.2.12

## 0.17.7

### Patch Changes

- 5ad5d5b: **Core Build Tools**
  - vite: Updated to `7.0.3` (latest)
  - vite-tsconfig-paths: Updated to `5.1.4` (latest)
  - vite-plugin-dts: Updated to `4.5.4` (latest)

  **Testing Framework**
  - vitest: Updated to `3.2.4` (latest)
  - @vitest/ui: Updated to `3.2.4` (latest)

  **React Plugins**
  - @vitejs/plugin-react: Updated to `4.6.0` (latest)
  - @vitejs/plugin-react-swc: Updated to `3.10.2` (latest)

  **Additional Plugins**
  - vite-plugin-svgr: Updated to `4.3.0` (latest)
  - @tailwindcss/vite: Updated to `4.1.11` (latest)

- Updated dependencies [5ad5d5b]
- Updated dependencies [ca74897]
- Updated dependencies [9453d27]
  - @cloudoperators/juno-messages-provider@0.2.11
  - @cloudoperators/juno-ui-components@5.1.0
  - @cloudoperators/juno-url-state-provider@3.0.5

## 0.17.6

### Patch Changes

- 1d30fb5: Fix jsdom css parsing error (update jsdom dependencies)
- Updated dependencies [2da3003]
- Updated dependencies [1d30fb5]
- Updated dependencies [8d344a6]
  - @cloudoperators/juno-url-state-provider@3.0.4
  - @cloudoperators/juno-messages-provider@0.2.10
  - @cloudoperators/juno-ui-components@5.0.1

## 0.17.5

### Patch Changes

- 4dedb33: Upgrade to tailwind 4.0 and related changes
- Updated dependencies [01245c8]
- Updated dependencies [4dedb33]
  - @cloudoperators/juno-ui-components@5.0.0
  - @cloudoperators/juno-messages-provider@0.2.9

## 0.17.4

### Patch Changes

- 198dd13: Fix ComboBox Reset Behavior After Selection

## 0.17.3

### Patch Changes

- Updated dependencies [b693d90]
  - @cloudoperators/juno-url-state-provider@3.0.3

## 0.17.2

### Patch Changes

- Updated dependencies [5488568]
- Updated dependencies [6ef7f8d]
  - @cloudoperators/juno-ui-components@4.0.1
  - @cloudoperators/juno-messages-provider@0.2.8

## 0.17.1

### Patch Changes

- 7317372: Restore Firefox warning for allow_client_cert flag in Supernova
- Updated dependencies [7317372]
  - @cloudoperators/juno-messages-provider@0.2.7

## 0.17.0

### Minor Changes

- 3474c87: Changed suitable Selects to ComboBox

### Patch Changes

- 483d9ee: Update react version to 19.1.0
- Updated dependencies [483d9ee]
- Updated dependencies [483d9ee]
  - @cloudoperators/juno-ui-components@4.0.0
  - @cloudoperators/juno-url-state-provider@3.0.2
  - @cloudoperators/juno-messages-provider@0.2.6

## 0.16.7

### Patch Changes

- Updated dependencies [cdae407]
- Updated dependencies [7230774]
- Updated dependencies [a9e8592]
- Updated dependencies [43d6aa0]
  - @cloudoperators/juno-ui-components@3.1.1
  - @cloudoperators/juno-url-state-provider@3.0.1
  - @cloudoperators/juno-messages-provider@0.2.5

## 0.16.6

### Patch Changes

- 6b5e878: - Rollback `url-state-provider` back to `v1.3.2`.
  - `url-state-provider` will now ignore Hashed(#) part of the URL while encoding/decoding query parameters.
  - Removed dependency of `url-state-provider-v1` in all internal applications.
- Updated dependencies [9ff1784]
- Updated dependencies [4e8a5ef]
- Updated dependencies [f48439c]
- Updated dependencies [6b5e878]
  - @cloudoperators/juno-ui-components@3.0.1
  - @cloudoperators/juno-url-state-provider@3.0.0

## 0.16.5

### Patch Changes

- e5cf6b6: React 19 Upgrade. Phase 1 - Upgrade to React 18.3
- Updated dependencies [e5cf6b6]
- Updated dependencies [02cb67a]
- Updated dependencies [cdba61c]
  - @cloudoperators/juno-messages-provider@0.2.4
  - @cloudoperators/juno-ui-components@3.0.0
  - @cloudoperators/juno-url-state-provider@2.3.4

## 0.16.4

### Patch Changes

- c92895d: fixed lint errors through typing, correct usage of functions
- da8c585: Complete store is now typed, reduced linting issues
- Updated dependencies [150b32d]
  - @cloudoperators/juno-url-state-provider@2.3.2
  - @cloudoperators/juno-messages-provider@0.2.2
  - @cloudoperators/juno-ui-components@2.38.1

## 0.16.3

### Patch Changes

- d595b9d: reducing unnecessary @ts-ignore directives, improving type safety and code clarity in region components and alert slice

## 0.16.2

### Patch Changes

- 4834d12: reducing unnecessary @ts-ignore directives, improving type safety and code clarity in filter components
- Updated dependencies [43fc5b7]
  - @cloudoperators/juno-ui-components@2.38.0

## 0.16.1

### Patch Changes

- 326b01e: Transfer supernova to TypeScript
- Updated dependencies [c450e60]
  - @cloudoperators/juno-ui-components@2.37.0

## 0.16.0

### Minor Changes

- b3be0d7: Supernova supports new URL structure behind a feature flat `enableNewUrlStructure` but this is not enabled by default but it can be enabled via app props.

## 0.15.0

### Minor Changes

- 92719cf: Refactored fetch with ReactQuery and minor UI improvements

### Patch Changes

- Updated dependencies [6f6b742]
- Updated dependencies [212e32b]
- Updated dependencies [2191270]
  - @cloudoperators/juno-ui-components@2.35.2

## 0.14.6

### Patch Changes

- 454764a: Fixes an error where some error messages were not displayed
- 454764a: Introduced react query
- Updated dependencies [e96f612]
- Updated dependencies [b12fa10]
- Updated dependencies [6877281]
- Updated dependencies [fbd1880]
- Updated dependencies [a3c43a0]
  - @cloudoperators/juno-ui-components@2.34.0

## 0.14.5

### Patch Changes

- f25740e: Delete juno-utils package
- Updated dependencies [8e6e94d]
- Updated dependencies [385ebcf]
- Updated dependencies [b99caff]
- Updated dependencies [5d186c7]
  - @cloudoperators/juno-ui-components@2.33.0

## 0.14.4

### Patch Changes

- 8615024: Replace useEndlessScrollList from utils to ui-componetns and utils deprecation
- Updated dependencies [a0ee034]
- Updated dependencies [8615024]
  - @cloudoperators/juno-ui-components@2.32.0
  - @cloudoperators/juno-utils@1.1.15

## 0.14.3

### Patch Changes

- 879812b: InitialFilters whose value is not an array are not added to ActiveFilters.
- Updated dependencies [b1a5eb1]
- Updated dependencies [c9190d0]
- Updated dependencies [18ebaba]
  - @cloudoperators/juno-ui-components@2.30.0

## 0.14.2

### Patch Changes

- fb9146a: migrate greenhouse to vite and adjust all dependent apps to export needed entrypoints
- Updated dependencies [f6f054f]
- Updated dependencies [4bcff19]
- Updated dependencies [28a8d38]
- Updated dependencies [fb9146a]
  - @cloudoperators/juno-ui-components@2.27.0

## 0.14.1

### Patch Changes

- 95d921f: Make web workers in supernova inline which allows it to run in greenhouse
- 6901130: Build and test system migrated to vite
- Updated dependencies [f307966]
- Updated dependencies [bcb45f5]
- Updated dependencies [4a9e17a]
- Updated dependencies [3ec48c0]
- Updated dependencies [3e21132]
- Updated dependencies [436f35a]
- Updated dependencies [24fec5c]
- Updated dependencies [aaea462]
  - @cloudoperators/juno-ui-components@2.25.0

## 0.14.0

### Minor Changes

- d243b41: Introduced the user object and initial filters, which replace auth.

### Patch Changes

- 054f654: fix(supernova): filters invalid keys from initialFilters instead of completely discarding all initialFilters
- Updated dependencies [aa185b4]
- Updated dependencies [4ded874]
  - @cloudoperators/juno-ui-components@2.23.0

## 0.13.0

### Minor Changes

- fbe014f: Scheduled alerts are now also displayed in the alert details. Additionally, the alerts overview now shows only the longest-lasting silence and/or inhibitor.

### Patch Changes

- 0829db9: fixes the issue where the support group filter was re-added when the active filters became empty
- 14b6683: Prevent editable TextInputs if name was given by auth.
- Updated dependencies [68e3984]
- Updated dependencies [8c3d471]
- Updated dependencies [e27e340]
- Updated dependencies [59c00bb]
  - @cloudoperators/juno-ui-components@2.21.0

## 0.12.0

### Minor Changes

- 1f02087: feat(supernova): enable editing name, if user is anonymous

### Patch Changes

- Updated dependencies [4ad82f4]
  - @cloudoperators/juno-ui-components@2.20.0

## 0.11.3

### Patch Changes

- c51c8bf: chore(supernova): add screenshots to readme
- 1b7cb95: Fixed the useCommunication hook to properly enable and handle filters derived from the URL. This ensures that the communication layer respects the filter parameters passed via the URL, improving synchronization between the app state and the URL.

## 0.11.2

### Patch Changes

- 96754c1: chore(supernova): updates README and adds secretProps_sample
- Updated dependencies [8449754]
- Updated dependencies [d1c14e2]
  - @cloudoperators/juno-ui-components@2.19.0

## 0.11.1

### Patch Changes

- 42a8ef2: Correct linter in supernova and fixed title check workflow and docs
- Updated dependencies [502ec8f]
- Updated dependencies [990af5a]
- Updated dependencies [ea09b68]
- Updated dependencies [7f4d17a]
  - @cloudoperators/juno-ui-components@2.18.0
