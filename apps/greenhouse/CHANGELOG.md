# @cloudoperators/juno-app-greenhouse

## 1.0.1

### Patch Changes

- 75cd8bf: Admin Area cross-tab navigation: Cluster and PluginPreset values in the Plugin Instance detail are now clickable links to their detail views. In Exposed Services, the Cluster and Plugin columns link to the Cluster detail and Plugin Instance detail respectively. The External Link component now renders inline (text + icon on one line, only the link is clickable). The Plugin Instance detail layout is responsive and stacks into rows on small screens.
- ee4dfb0: Admin Area filter dropdowns: already-selected filter values are now hidden from the value combobox and reappear when removed or cleared. Inactive filter values are excluded from this hiding so they remain re-selectable. Filter type keys always stay visible in the type selector. The filter label was updated from "Filter" to "Filter by".
- d30917f: Admin Area now preserves filter and navigation state. Selected filters and search terms are remembered per page, so navigating back via breadcrumbs or switching between the PluginPresets, Clusters, and Exposed Services tabs returns you to the deepest detail page you were viewing with its filters intact. The last visited page for each section is captured passively on every navigation, so state is preserved no matter how you leave a section (tab switch, breadcrumb, or a cross-section link), and a filter from one section no longer leaks into another when you follow a cross-section link.
- dd48f91: Admin Area status column redesign: merged the separate status-icon and "Ready/Not Ready" text columns into a single Status column across all list views (Clusters, PluginPresets, ClusterDetail plugin instances, PluginPresetDetail plugin instances). Column headers now show "Status" text instead of the monitorHeart icon. The Cluster Detail node count no longer shows zero-value counts (e.g. "8 nodes (8 ready)" instead of "8 nodes (8 ready, 0 not ready)").
- Updated dependencies [69913a0]
  - @cloudoperators/juno-app-supernova@0.21.0

## 1.0.0

### Major Changes

- 71acaaa: Add optional `avatarBaseUrl` app prop and thread it through `AuthProvider` to `oidcSession`, `tokenSession`, and `mockedSession`. Deployments must set this prop to restore avatar image URLs. When omitted, `avatarUrl` fields in parsed token data are empty strings.

### Patch Changes

- Updated dependencies [37d3354]
- Updated dependencies [71acaaa]
  - @cloudoperators/juno-ui-components@9.13.1
  - @cloudoperators/juno-oauth@2.0.0
  - @cloudoperators/juno-app-doop@2.6.58
  - @cloudoperators/juno-app-heureka@1.1.33
  - @cloudoperators/juno-app-supernova@0.20.27
  - @cloudoperators/juno-messages-provider@0.2.68

## 0.15.3

### Patch Changes

- Updated dependencies [3e27c76]
- Updated dependencies [3e27c76]
- Updated dependencies [791f7b8]
- Updated dependencies [109acc0]
  - @cloudoperators/juno-ui-components@9.13.0
  - @cloudoperators/juno-app-doop@2.6.57
  - @cloudoperators/juno-app-supernova@0.20.26
  - @cloudoperators/juno-app-heureka@1.1.32
  - @cloudoperators/juno-messages-provider@0.2.67

## 0.15.2

### Patch Changes

- Updated dependencies [cdc657b]
  - @cloudoperators/juno-ui-components@9.12.0
  - @cloudoperators/juno-app-doop@2.6.56
  - @cloudoperators/juno-app-heureka@1.1.31
  - @cloudoperators/juno-app-supernova@0.20.25
  - @cloudoperators/juno-messages-provider@0.2.66

## 0.15.1

### Patch Changes

- Updated dependencies [c4f9f59]
- Updated dependencies [ca8b6a9]
- Updated dependencies [8af109e]
- Updated dependencies [6b269c1]
  - @cloudoperators/juno-ui-components@9.11.0
  - @cloudoperators/juno-app-doop@2.6.55
  - @cloudoperators/juno-app-heureka@1.1.30
  - @cloudoperators/juno-app-supernova@0.20.24
  - @cloudoperators/juno-messages-provider@0.2.65

## 0.15.0

### Minor Changes

- b552bb4: Load plugin UIs as remote microfrontends from the URL in their Kubernetes resource, and render Status-based loading, not-found, and error states (each plugin now runs inside an error boundary so a failure no longer affects the shell). Runtime errors inside a mounted plugin's separate React root are caught and surfaced via the same error/retry UI; async mount rejections are handled; and cache-busting on retry bypasses the browser's native ES-module cache for remote bundles.

### Patch Changes

- Updated dependencies [b552bb4]
- Updated dependencies [b552bb4]
  - @cloudoperators/greenhouse-core@0.2.3
  - @cloudoperators/juno-app-supernova@0.20.23
  - @cloudoperators/juno-app-doop@2.6.54
  - @cloudoperators/juno-app-heureka@1.1.29

## 0.14.23

### Patch Changes

- Updated dependencies [858e274]
  - @cloudoperators/juno-ui-components@9.10.1
  - @cloudoperators/juno-app-doop@2.6.53
  - @cloudoperators/juno-app-heureka@1.1.28
  - @cloudoperators/juno-app-supernova@0.20.22
  - @cloudoperators/juno-messages-provider@0.2.64

## 0.14.22

### Patch Changes

- Updated dependencies [b3d8a3f]
- Updated dependencies [6633d54]
- Updated dependencies [090ed75]
- Updated dependencies [6633d54]
- Updated dependencies [671b1f4]
- Updated dependencies [c8bbbd8]
  - @cloudoperators/juno-app-supernova@0.20.21
  - @cloudoperators/juno-app-doop@2.6.52
  - @cloudoperators/juno-app-heureka@1.1.27
  - @cloudoperators/greenhouse-core@0.2.2
  - @cloudoperators/juno-k8s-client@1.1.8
  - @cloudoperators/juno-messages-provider@0.2.63
  - @cloudoperators/juno-ui-components@9.10.0

## 0.14.21

### Patch Changes

- Updated dependencies [4afc2c5]
- Updated dependencies [b808e6b]
  - @cloudoperators/juno-url-state-provider@3.0.13
  - @cloudoperators/juno-ui-components@9.9.2
  - @cloudoperators/juno-app-doop@2.6.51
  - @cloudoperators/juno-app-heureka@1.1.26
  - @cloudoperators/juno-app-supernova@0.20.20
  - @cloudoperators/juno-messages-provider@0.2.62

## 0.14.20

### Patch Changes

- Updated dependencies [f109123]
  - @cloudoperators/juno-ui-components@9.9.1
  - @cloudoperators/juno-app-doop@2.6.50
  - @cloudoperators/juno-app-heureka@1.1.25
  - @cloudoperators/juno-app-supernova@0.20.19
  - @cloudoperators/juno-messages-provider@0.2.61

## 0.14.19

### Patch Changes

- Updated dependencies [485fd71]
  - @cloudoperators/greenhouse-core@0.2.1
  - @cloudoperators/juno-app-doop@2.6.49
  - @cloudoperators/juno-app-heureka@1.1.24
  - @cloudoperators/juno-app-supernova@0.20.18

## 0.14.18

### Patch Changes

- 070df91: Fix admin tab filters being lost or mixed up after navigating away from the admin section and back. Default filters are now re-applied correctly on first visit to each tab, user-modified filters (including explicitly cleared state) are preserved on return, and filters no longer bleed between tabs when returning from a non-admin section like Compliance.
- 46600d6: refactor(greenhouse): read `plugin` export from each dynamically-imported plugin

  The loader at `src/hooks/usePluginLoader.ts` now imports `Plugin` from `@cloudoperators/greenhouse-core` instead of `@cloudoperators/juno-app-supernova`, and each `case` in the plugin switch pulls the single `plugin` export off the imported module: `module = (await import(...)).plugin`. Plugins expose their whole `Plugin` as one named export so future contract changes (new / renamed methods) do not require touching any plugin — the shell is the only side that adapts. Loader runtime behaviour is unchanged.

- Updated dependencies [68fc3fb]
- Updated dependencies [46600d6]
- Updated dependencies [46600d6]
- Updated dependencies [46600d6]
- Updated dependencies [46600d6]
  - @cloudoperators/juno-ui-components@9.9.0
  - @cloudoperators/juno-app-doop@2.6.48
  - @cloudoperators/greenhouse-core@0.2.0
  - @cloudoperators/juno-app-heureka@1.1.23
  - @cloudoperators/juno-app-supernova@0.20.17
  - @cloudoperators/juno-messages-provider@0.2.60

## 0.14.17

### Patch Changes

- b148f33: fix(greenhouse): rebuild Docker image to fix CVE-2026-111497 (brotli-libs out-of-bounds write)
- Updated dependencies [b148f33]
- Updated dependencies [d066076]
  - @cloudoperators/juno-app-supernova@0.20.16
  - @cloudoperators/juno-ui-components@9.8.0
  - @cloudoperators/juno-app-doop@2.6.47
  - @cloudoperators/juno-app-heureka@1.1.22
  - @cloudoperators/juno-messages-provider@0.2.59

## 0.14.16

### Patch Changes

- Updated dependencies [4c952c8]
- Updated dependencies [322b388]
- Updated dependencies [67e7695]
  - @cloudoperators/juno-ui-components@9.7.2
  - @cloudoperators/juno-app-doop@2.6.46
  - @cloudoperators/juno-app-heureka@1.1.21
  - @cloudoperators/juno-app-supernova@0.20.15
  - @cloudoperators/juno-messages-provider@0.2.58

## 0.14.15

### Patch Changes

- Updated dependencies [d72bd2f]
  - @cloudoperators/juno-ui-components@9.7.1
  - @cloudoperators/juno-app-doop@2.6.45
  - @cloudoperators/juno-app-heureka@1.1.20
  - @cloudoperators/juno-app-supernova@0.20.14
  - @cloudoperators/juno-messages-provider@0.2.57

## 0.14.14

### Patch Changes

- Updated dependencies [e103754]
- Updated dependencies [2c6a280]
  - @cloudoperators/juno-ui-components@9.7.0
  - @cloudoperators/juno-app-doop@2.6.44
  - @cloudoperators/juno-app-heureka@1.1.19
  - @cloudoperators/juno-app-supernova@0.20.13
  - @cloudoperators/juno-messages-provider@0.2.56

## 0.14.13

### Patch Changes

- Updated dependencies [b36e805]
- Updated dependencies [b7ef8b8]
- Updated dependencies [4bea2c7]
- Updated dependencies [2a55a2a]
- Updated dependencies [a455f60]
- Updated dependencies [324f81a]
- Updated dependencies [324f81a]
  - @cloudoperators/juno-ui-components@9.6.0
  - @cloudoperators/juno-app-heureka@1.1.18
  - @cloudoperators/juno-app-supernova@0.20.12
  - @cloudoperators/juno-app-doop@2.6.43
  - @cloudoperators/juno-messages-provider@0.2.55

## 0.14.12

### Patch Changes

- 8e22aa1: Release packages that failed to publish due to invalid changeset flags

  These packages were version bumped in PR #2000 but failed to publish to npm due to invalid flags in the release script. This patch changeset ensures they will be properly published in the next release cycle with the corrected publish command.

- Updated dependencies [8e22aa1]
  - @cloudoperators/greenhouse-auth-provider@1.0.5
  - @cloudoperators/juno-app-doop@2.6.42
  - @cloudoperators/juno-app-heureka@1.1.17
  - @cloudoperators/juno-app-supernova@0.20.11
  - @cloudoperators/juno-k8s-client@1.1.7
  - @cloudoperators/juno-messages-provider@0.2.54
  - @cloudoperators/juno-oauth@1.5.1
  - @cloudoperators/juno-ui-components@9.5.1
  - @cloudoperators/juno-url-state-provider@3.0.12

## 0.14.11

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

- 824aa2b: chore(deps): upgrade @codemirror packages
  - @codemirror/state from 6.7.2 to 6.7.6
  - @codemirror/view from 6.43.10 to 6.43.13
- fb58631: chore(deps): upgrade js-yaml from 4.3.2 to 5.4.2
  - Upgrade js-yaml to v5.4.2 which includes built-in TypeScript types
  - Remove @types/js-yaml dependency (no longer needed)
  - Update import to use named export (dump) instead of default import
  - All tests and type checks pass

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
- Updated dependencies [00d3f33]
- Updated dependencies [414e9f1]
- Updated dependencies [dd1c36c]
- Updated dependencies [fbdc3b9]
- Updated dependencies [703c792]
- Updated dependencies [824aa2b]
- Updated dependencies [51999d2]
  - @cloudoperators/juno-app-heureka@1.1.16
  - @cloudoperators/juno-app-doop@2.6.41
  - @cloudoperators/juno-app-supernova@0.20.10
  - @cloudoperators/juno-ui-components@9.5.0
  - @cloudoperators/juno-oauth@1.5.0
  - @cloudoperators/greenhouse-auth-provider@1.0.4
  - @cloudoperators/juno-k8s-client@1.1.6
  - @cloudoperators/juno-url-state-provider@3.0.11
  - @cloudoperators/juno-messages-provider@0.2.53

## 0.14.10

### Patch Changes

- d550757: Remove legacy core-apps/org-admin code and dependencies
- 60fe4fc: Upgraded @tanstack/react-router to v1.170.36 and fixed error handling to accommodate the new ErrorComponentProps type where error is now typed as unknown instead of Error.
- Updated dependencies [60fe4fc]
- Updated dependencies [8869803]
  - @cloudoperators/juno-app-supernova@0.20.9
  - @cloudoperators/juno-app-heureka@1.1.15
  - @cloudoperators/juno-app-doop@2.6.40
  - @cloudoperators/juno-ui-components@9.4.2
  - @cloudoperators/juno-messages-provider@0.2.52

## 0.14.9

### Patch Changes

- 2ac8ba1: fix(greenhouse): correct cluster type label key to fix empty cluster type filter
- Updated dependencies [79b2baa]
- Updated dependencies [d9209cd]
- Updated dependencies [1f68296]
- Updated dependencies [fe3f4e2]
  - @cloudoperators/juno-app-heureka@1.1.14
  - @cloudoperators/juno-app-doop@2.6.39
  - @cloudoperators/juno-app-supernova@0.20.8
  - @cloudoperators/juno-ui-components@9.4.1
  - @cloudoperators/juno-messages-provider@0.2.51

## 0.14.8

### Patch Changes

- Updated dependencies [fbdd98e]
- Updated dependencies [142d743]
- Updated dependencies [c295413]
- Updated dependencies [11f6bc0]
  - @cloudoperators/juno-ui-components@9.4.0
  - @cloudoperators/juno-app-heureka@1.1.13
  - @cloudoperators/juno-app-doop@2.6.38
  - @cloudoperators/juno-app-supernova@0.20.7
  - @cloudoperators/juno-messages-provider@0.2.50

## 0.14.7

### Patch Changes

- Updated dependencies [48dd344]
- Updated dependencies [004c31a]
- Updated dependencies [93b60e6]
- Updated dependencies [0a81007]
  - @cloudoperators/juno-ui-components@9.3.0
  - @cloudoperators/juno-app-doop@2.6.37
  - @cloudoperators/juno-app-heureka@1.1.12
  - @cloudoperators/juno-app-supernova@0.20.6
  - @cloudoperators/juno-messages-provider@0.2.49

## 0.14.6

### Patch Changes

- f2f7fde: Updated pnpm, storybook and override postcss
- 5ba36b2: Visualizes PluginDefinition versions in the Greenhouse dashboard so operators can quickly see which version is deployed where. Adds PluginPreset.status.pluginDefinitionVersion to the PluginPreset list and PluginPreset detail, and Plugin.status.helmChart fields to the Plugin instance detail.
- Updated dependencies [9e069b7]
- Updated dependencies [f2f7fde]
- Updated dependencies [0e59fc8]
- Updated dependencies [1830872]
- Updated dependencies [b736c03]
- Updated dependencies [cf79a1f]
- Updated dependencies [3a9760d]
  - @cloudoperators/juno-ui-components@9.2.0
  - @cloudoperators/juno-app-supernova@0.20.5
  - @cloudoperators/juno-app-heureka@1.1.11
  - @cloudoperators/juno-app-doop@2.6.36
  - @cloudoperators/juno-messages-provider@0.2.48

## 0.14.5

### Patch Changes

- Updated dependencies [9033fcd]
- Updated dependencies [aab4de3]
- Updated dependencies [21013be]
  - @cloudoperators/juno-ui-components@9.1.0
  - @cloudoperators/juno-app-doop@2.6.35
  - @cloudoperators/juno-app-heureka@1.1.10
  - @cloudoperators/juno-app-supernova@0.20.4
  - @cloudoperators/juno-messages-provider@0.2.47

## 0.14.4

### Patch Changes

- Updated dependencies [72b2ba6]
- Updated dependencies [f5ee711]
  - @cloudoperators/juno-ui-components@9.0.1
  - @cloudoperators/juno-app-doop@2.6.34
  - @cloudoperators/juno-app-heureka@1.1.9
  - @cloudoperators/juno-app-supernova@0.20.3
  - @cloudoperators/juno-messages-provider@0.2.46

## 0.14.3

### Patch Changes

- 1f9c710: Fixed `DataGridToolbar` inconsistencies in Admin Area across all tabs:
  - "Clear all" button placed near selected filter pills
  - Text "(X ready, X not ready)" and "Last updated: ..." gray colour
  - `DataGridToolbar` component always used to ensure alignment
- Updated dependencies [96ecfe1]
  - @cloudoperators/juno-ui-components@9.0.0
  - @cloudoperators/juno-app-doop@2.6.33
  - @cloudoperators/juno-app-heureka@1.1.8
  - @cloudoperators/juno-app-supernova@0.20.2
  - @cloudoperators/juno-messages-provider@0.2.45

## 0.14.2

### Patch Changes

- Updated dependencies [ba2d9ae]
- Updated dependencies [2a5c77e]
- Updated dependencies [b6f1f3b]
- Updated dependencies [2bc74cc]
- Updated dependencies [2bc74cc]
- Updated dependencies [84a6051]
- Updated dependencies [92319d7]
  - @cloudoperators/juno-ui-components@8.1.0
  - @cloudoperators/juno-app-doop@2.6.32
  - @cloudoperators/juno-app-heureka@1.1.7
  - @cloudoperators/juno-app-supernova@0.20.1
  - @cloudoperators/juno-messages-provider@0.2.44

## 0.14.1

### Patch Changes

- Updated dependencies [110841c]
- Updated dependencies [1a99afb]
- Updated dependencies [0e1f1d6]
- Updated dependencies [d09aeff]
- Updated dependencies [1c09e1a]
  - @cloudoperators/juno-app-supernova@0.20.0
  - @cloudoperators/juno-ui-components@8.0.0
  - @cloudoperators/juno-app-heureka@1.1.6
  - @cloudoperators/juno-app-doop@2.6.31
  - @cloudoperators/juno-messages-provider@0.2.43

## 0.14.0

### Minor Changes

- 354ae24: Show release name in plugin instance detail page
- f7c7b5c: Add new Clusters dashboard

### Patch Changes

- 85d915e: Fixed typos and spacing issue for PluginPreset and Cluster tabs
- Updated dependencies [f401418]
  - @cloudoperators/juno-ui-components@7.0.0
  - @cloudoperators/juno-app-doop@2.6.30
  - @cloudoperators/juno-app-heureka@1.1.5
  - @cloudoperators/juno-app-supernova@0.19.34
  - @cloudoperators/juno-messages-provider@0.2.42

## 0.13.0

### Minor Changes

- 1042d50: - Add a list of exposed services for all plugins
  - Updated the plugin instance detail page to display a list of exposed services under `Details`, instead of a separate section.

### Patch Changes

- Updated dependencies [0e11c6e]
- Updated dependencies [374c671]
- Updated dependencies [44f2140]
- Updated dependencies [1ce58f0]
- Updated dependencies [b2844e4]
- Updated dependencies [c29127f]
  - @cloudoperators/juno-url-state-provider@3.0.10
  - @cloudoperators/juno-messages-provider@0.2.41
  - @cloudoperators/juno-ui-components@6.5.0
  - @cloudoperators/juno-app-supernova@0.19.33
  - @cloudoperators/juno-app-heureka@1.1.4
  - @cloudoperators/juno-app-doop@2.6.29

## 0.12.10

### Patch Changes

- c828ab1: Improve ReadinessConditions layout with responsive column widths
- ed9353f: Update tanstack dependencies to latest version
- Updated dependencies [4ef8a72]
- Updated dependencies [6ce5352]
- Updated dependencies [ed9353f]
- Updated dependencies [f1e2c7b]
- Updated dependencies [9eaed28]
- Updated dependencies [07a0bf8]
  - @cloudoperators/juno-app-heureka@1.1.3
  - @cloudoperators/juno-ui-components@6.4.0
  - @cloudoperators/juno-app-supernova@0.19.32
  - @cloudoperators/juno-app-doop@2.6.28
  - @cloudoperators/juno-messages-provider@0.2.40
  - @cloudoperators/greenhouse-auth-provider@1.0.3
  - @cloudoperators/juno-k8s-client@1.1.5
  - @cloudoperators/juno-oauth@1.4.11
  - @cloudoperators/juno-url-state-provider@3.0.9

## 0.12.9

### Patch Changes

- Updated dependencies [88b24ac]
  - @cloudoperators/juno-k8s-client@1.1.5

## 0.12.8

### Patch Changes

- f0e8ddc: Upgraded Vite from 7.x to 8.0.10 and TypeScript from 5.x to 6.0.2 across all packages and apps.
- Updated dependencies [031af0b]
- Updated dependencies [f0e8ddc]
- Updated dependencies [377981a]
  - @cloudoperators/juno-ui-components@6.3.1
  - @cloudoperators/greenhouse-auth-provider@1.0.3
  - @cloudoperators/juno-url-state-provider@3.0.9
  - @cloudoperators/juno-messages-provider@0.2.39
  - @cloudoperators/juno-k8s-client@1.1.4
  - @cloudoperators/juno-app-supernova@0.19.31
  - @cloudoperators/juno-oauth@1.4.11
  - @cloudoperators/juno-app-heureka@1.1.2
  - @cloudoperators/juno-app-doop@2.6.27

## 0.12.7

### Patch Changes

- Updated dependencies [9ea760e]
- Updated dependencies [e69fd99]
  - @cloudoperators/juno-ui-components@6.3.0
  - @cloudoperators/juno-app-supernova@0.19.30
  - @cloudoperators/juno-app-doop@2.6.26
  - @cloudoperators/juno-app-heureka@1.1.1
  - @cloudoperators/juno-messages-provider@0.2.38

## 0.12.6

### Patch Changes

- Updated dependencies [9bf3fcb]
  - @cloudoperators/juno-messages-provider@0.2.37
  - @cloudoperators/juno-app-doop@2.6.25
  - @cloudoperators/juno-app-supernova@0.19.29

## 0.12.5

### Patch Changes

- Updated dependencies [98a250f]
  - @cloudoperators/juno-messages-provider@0.2.36
  - @cloudoperators/juno-app-doop@2.6.24
  - @cloudoperators/juno-app-supernova@0.19.28

## 0.12.4

### Patch Changes

- Updated dependencies [c4a3574]
  - @cloudoperators/juno-messages-provider@0.2.35
  - @cloudoperators/juno-app-doop@2.6.23
  - @cloudoperators/juno-app-supernova@0.19.27

## 0.12.3

### Patch Changes

- Updated dependencies [f7682fd]
  - @cloudoperators/juno-app-supernova@0.19.26

## 0.12.2

### Patch Changes

- bacab82: fix: address CVE-2026-4800 vulnerability in lodash
- Updated dependencies [43695db]
  - @cloudoperators/juno-app-heureka@1.1.0
  - @cloudoperators/greenhouse-auth-provider@1.0.2

## 0.12.1

### Patch Changes

- 6bea057: Address UI feedback: inline status bars for PluginPresets and PluginInstances, Configuration tab in PluginInstanceDetail, rename BasicInformation to Details.
- b4bc2c2: Fix high vulnerabilities related to transitive dependencies `picomatch` by upgrading root project dependencies and where not possible, locking `picomatch` at versions without vulnerabilities.
- 6bea057: Address UI feedback on new admin area.
- Updated dependencies [078d641]
- Updated dependencies [b4bc2c2]
- Updated dependencies [f69e63e]
  - @cloudoperators/juno-ui-components@6.2.1
  - @cloudoperators/juno-app-supernova@0.19.25
  - @cloudoperators/juno-app-heureka@1.0.6
  - @cloudoperators/juno-app-doop@2.6.22
  - @cloudoperators/greenhouse-auth-provider@1.0.1
  - @cloudoperators/juno-k8s-client@1.1.3
  - @cloudoperators/juno-messages-provider@0.2.34
  - @cloudoperators/juno-oauth@1.4.10
  - @cloudoperators/juno-url-state-provider@3.0.8

## 0.12.0

### Minor Changes

- e5deade: Optimize plugin loading with dynamic imports and improve navigation between plugins. Plugins now load on-demand instead of being bundled upfront, reducing initial bundle size by 66%. Added module caching to eliminate loading spinners on return visits. Fixed URL state pollution when switching between plugins using TanStack Router's remountDeps. Also filters plugins server-side to fetch only UI plugins.

### Patch Changes

- b7becbc: Resolves all CodeQL static analysis warnings to improve code quality, reliability, and maintainability. These fixes address potential bugs, redundant code, and anti-patterns detected by automated code scanning.
- 25237e6: Pin CodeMirror dependencies
- c8a6676: Removes unused variables, imports, functions, and classes identified by static code analysis to improve code quality and maintainability.
- c2bc301: Restructure ShellLayout to apply padding only to content area rather than the entire main container. This allows NotificationsContainer (demo banner) to stick to the top without padding while eliminating unwanted whitespace below PluginNav.
- 32a4b5f: Add foldGutter and foldKeymap extensions to enable collapsing/expanding YAML attributes in the viewer. Users can now click fold icons in the gutter to collapse nested structures.
- Updated dependencies [b7becbc]
- Updated dependencies [8a6d495]
- Updated dependencies [e5deade]
- Updated dependencies [51dfc1c]
- Updated dependencies [c8a6676]
- Updated dependencies [dac772c]
  - @cloudoperators/juno-ui-components@6.2.0
  - @cloudoperators/juno-app-supernova@0.19.24
  - @cloudoperators/juno-app-doop@2.6.21
  - @cloudoperators/juno-app-heureka@1.0.5
  - @cloudoperators/juno-messages-provider@0.2.33
  - @cloudoperators/greenhouse-auth-provider@1.0.0
  - @cloudoperators/juno-k8s-client@1.1.2
  - @cloudoperators/juno-oauth@1.4.9
  - @cloudoperators/juno-url-state-provider@3.0.7

## 0.11.3

### Patch Changes

- 332b710: Adds link to the exposed service withi.
- Updated dependencies [11eabd6]
  - @cloudoperators/juno-ui-components@6.1.3
  - @cloudoperators/juno-app-doop@2.6.20
  - @cloudoperators/juno-app-heureka@1.0.4
  - @cloudoperators/juno-app-supernova@0.19.23
  - @cloudoperators/juno-messages-provider@0.2.32

## 0.11.2

### Patch Changes

- 13ef69a: Correctly extract organisation name from URL with basePath and add TypeScript types and Zod validation for auth system.
- 4bbfb0e: Improve ErrorMessage type safety.
- 252b908: Migrate YamlViewer from @uiw/react-codemirror to native CodeMirror packages
- Updated dependencies [c6ab015]
- Updated dependencies [4bbfb0e]
- Updated dependencies [68ba389]
  - @cloudoperators/juno-app-heureka@1.0.3
  - @cloudoperators/juno-ui-components@6.1.2
  - @cloudoperators/juno-app-doop@2.6.19
  - @cloudoperators/juno-app-supernova@0.19.22
  - @cloudoperators/juno-messages-provider@0.2.31

## 0.11.1

### Patch Changes

- 3351602: Upgrade aquasecurity/trivy-action because of deleted release.

## 0.11.0

### Minor Changes

- 7333427: Replace old admin area with the new one.

### Patch Changes

- 9c81f92: Added type guard to check if error is an `Error` instance before accessing `message` property, preventing potential `undefined` display to users
- d98d06a: Removed inline error message from ReconcileButton and use MessagesProvider instead to display page level errors.

## 0.10.0

### Minor Changes

- 39de31e: Add reconcile button to annotate PluginPreset and Plugin resources.

### Patch Changes

- 2f84dbf: Introduces a new authentication provider package that enables secure, read-only authentication state sharing between the Greenhouse shell app and plugins.
- 441e92e: fix(greenhouse): prevent wide content from causing page-level horizontal scrollbar
- Updated dependencies [2f84dbf]
  - @cloudoperators/juno-app-heureka@1.0.2

## 0.9.0

### Minor Changes

- c786282: Added plugin instance detail page that can be accessible at `/admin/plugin-presets/$pluginPresetName/plugin-instances/$pluginInstance`.

### Patch Changes

- 42e57aa: Typed the plugin state in the store
- Updated dependencies [aff8f05]
- Updated dependencies [6b26feb]
  - @cloudoperators/juno-ui-components@6.1.1
  - @cloudoperators/juno-app-doop@2.6.18
  - @cloudoperators/juno-app-heureka@1.0.1
  - @cloudoperators/juno-app-supernova@0.19.21
  - @cloudoperators/juno-messages-provider@0.2.30

## 0.8.1

### Patch Changes

- 359d33c: Makes route search validation Zod v4–ready (filter by prefix before parse) and upgrade zod to v4
- 4a100f3: Replace JSON viewer with YAML editor for plugin preset admin area
- Updated dependencies [6246658]
- Updated dependencies [6a3c001]
- Updated dependencies [ce5ee1f]
- Updated dependencies [48156b0]
- Updated dependencies [359d33c]
- Updated dependencies [787458b]
  - @cloudoperators/juno-ui-components@6.1.0
  - @cloudoperators/juno-app-heureka@1.0.0
  - @cloudoperators/juno-app-supernova@0.19.20
  - @cloudoperators/juno-app-doop@2.6.17
  - @cloudoperators/juno-messages-provider@0.2.29

## 0.8.0

### Minor Changes

- 0e8a0bd: Add plugin preset detail view that can be accessible at `/admin/plugin-presets/:pluginPresetName`.

## 0.7.23

### Patch Changes

- 4d79f5a: The `/admin/plugin-presets` page now displays overview of available plugin presets, allows user to filter and see overall statistics.
- Updated dependencies [b886342]
- Updated dependencies [ccedd57]
- Updated dependencies [34716d7]
- Updated dependencies [0d62d35]
- Updated dependencies [129754c]
  - @cloudoperators/juno-ui-components@6.0.0
  - @cloudoperators/juno-app-supernova@0.19.19
  - @cloudoperators/juno-app-heureka@0.9.16
  - @cloudoperators/juno-app-doop@2.6.16
  - @cloudoperators/juno-messages-provider@0.2.28

## 0.7.22

### Patch Changes

- Updated dependencies [8dbe8e1]
- Updated dependencies [0ebf229]
  - @cloudoperators/juno-ui-components@5.12.0
  - @cloudoperators/juno-app-heureka@0.9.15
  - @cloudoperators/juno-app-doop@2.6.15
  - @cloudoperators/juno-app-supernova@0.19.18
  - @cloudoperators/juno-messages-provider@0.2.27

## 0.7.21

### Patch Changes

- Updated dependencies [eafad00]
- Updated dependencies [d73d9a2]
- Updated dependencies [0d19596]
  - @cloudoperators/juno-app-heureka@0.9.14
  - @cloudoperators/juno-ui-components@5.11.0
  - @cloudoperators/juno-app-doop@2.6.14
  - @cloudoperators/juno-app-supernova@0.19.17
  - @cloudoperators/juno-messages-provider@0.2.26

## 0.7.20

### Patch Changes

- Updated dependencies [a8d78e5]
- Updated dependencies [fbbe5ad]
  - @cloudoperators/juno-app-heureka@0.9.13
  - @cloudoperators/juno-ui-components@5.10.0
  - @cloudoperators/juno-app-doop@2.6.13
  - @cloudoperators/juno-app-supernova@0.19.16
  - @cloudoperators/juno-messages-provider@0.2.25

## 0.7.19

### Patch Changes

- 63a4867: Created basic layout and sub pages `/plugins`, `/teams` and `/clusters` for new admin area.
- Updated dependencies [3c0478b]
  - @cloudoperators/juno-ui-components@5.9.1
  - @cloudoperators/juno-app-doop@2.6.12
  - @cloudoperators/juno-app-heureka@0.9.12
  - @cloudoperators/juno-app-supernova@0.19.15
  - @cloudoperators/juno-messages-provider@0.2.24

## 0.7.18

### Patch Changes

- Updated dependencies [502da5f]
  - @cloudoperators/juno-app-doop@2.6.11

## 0.7.17

### Patch Changes

- e93df1a: For non-development environment always put organization name as subdomain.
- Updated dependencies [8ea0089]
  - @cloudoperators/juno-ui-components@5.9.0
  - @cloudoperators/juno-app-doop@2.6.10
  - @cloudoperators/juno-app-heureka@0.9.11
  - @cloudoperators/juno-app-supernova@0.19.14
  - @cloudoperators/juno-messages-provider@0.2.23

## 0.7.16

### Patch Changes

- Updated dependencies [463d791]
- Updated dependencies [25a91ac]
  - @cloudoperators/juno-app-supernova@0.19.13
  - @cloudoperators/juno-app-doop@2.6.9
  - @cloudoperators/juno-ui-components@5.8.2
  - @cloudoperators/juno-app-heureka@0.9.10
  - @cloudoperators/juno-messages-provider@0.2.22

## 0.7.15

### Patch Changes

- Updated dependencies [1bc71b6]
- Updated dependencies [86e6188]
  - @cloudoperators/juno-app-supernova@0.19.12
  - @cloudoperators/juno-ui-components@5.8.1
  - @cloudoperators/juno-app-doop@2.6.8
  - @cloudoperators/juno-app-heureka@0.9.9
  - @cloudoperators/juno-messages-provider@0.2.21

## 0.7.14

### Patch Changes

- Updated dependencies [6b45b16]
  - @cloudoperators/juno-app-heureka@0.9.8

## 0.7.13

### Patch Changes

- Updated dependencies [2125722]
- Updated dependencies [42ad17d]
  - @cloudoperators/juno-ui-components@5.8.0
  - @cloudoperators/juno-app-doop@2.6.7
  - @cloudoperators/juno-app-heureka@0.9.7
  - @cloudoperators/juno-app-supernova@0.19.11
  - @cloudoperators/juno-messages-provider@0.2.20

## 0.7.12

### Patch Changes

- f82caaa: Harmonized conflicting versions of dependencies.
- Updated dependencies [f82caaa]
- Updated dependencies [f82caaa]
- Updated dependencies [f82caaa]
  - @cloudoperators/juno-app-doop@2.6.6
  - @cloudoperators/juno-ui-components@5.7.1
  - @cloudoperators/juno-app-heureka@0.9.6
  - @cloudoperators/juno-app-supernova@0.19.10
  - @cloudoperators/juno-messages-provider@0.2.19

## 0.7.11

### Patch Changes

- 5931aab: Update tanstack router to fix issue where the basepath would be overwritten while redirection.
- Updated dependencies [5931aab]
- Updated dependencies [5931aab]
  - @cloudoperators/juno-app-supernova@0.19.9
  - @cloudoperators/juno-app-heureka@0.9.5
  - @cloudoperators/juno-app-doop@2.6.5

## 0.7.10

### Patch Changes

- f8b9234: Implements initial filter URL synchronization with removable filter pills and adds context store to prevent re-application during tab navigation.
- ce2fa02: Keep alerts plugin backward compatible after plugin name hamonization happened in the backend.
- Updated dependencies [0cf6a97]
- Updated dependencies [5261dfd]
- Updated dependencies [f8b9234]
- Updated dependencies [d3f9442]
  - @cloudoperators/juno-ui-components@5.7.0
  - @cloudoperators/juno-app-doop@2.6.4
  - @cloudoperators/juno-app-heureka@0.9.4
  - @cloudoperators/juno-app-supernova@0.19.8
  - @cloudoperators/juno-messages-provider@0.2.18

## 0.7.9

### Patch Changes

- e53d025: Removed unused dependencies.
- Updated dependencies [e53d025]
  - @cloudoperators/juno-url-state-provider@3.0.7
  - @cloudoperators/juno-k8s-client@1.1.2
  - @cloudoperators/juno-app-supernova@0.19.7
  - @cloudoperators/juno-app-heureka@0.9.3
  - @cloudoperators/juno-app-doop@2.6.3

## 0.7.8

### Patch Changes

- Updated dependencies [900b0be]
  - @cloudoperators/juno-ui-components@5.6.0
  - @cloudoperators/juno-app-doop@2.6.2
  - @cloudoperators/juno-app-heureka@0.9.2
  - @cloudoperators/juno-app-supernova@0.19.6
  - @cloudoperators/juno-messages-provider@0.2.17

## 0.7.7

### Patch Changes

- 061c843: Greenhouse now preserves the URL state of the currently opened app when navigating to another app and restores it back when that app is visited again.
- Updated dependencies [061c843]
- Updated dependencies [061c843]
  - @cloudoperators/juno-app-supernova@0.19.5
  - @cloudoperators/juno-app-doop@2.6.1

## 0.7.6

### Patch Changes

- 071ad50: `org` url search param is retained when navigating to other apps.
- Updated dependencies [071ad50]
- Updated dependencies [071ad50]
- Updated dependencies [071ad50]
- Updated dependencies [071ad50]
  - @cloudoperators/juno-app-doop@2.6.0
  - @cloudoperators/juno-url-state-provider@3.0.6
  - @cloudoperators/juno-app-supernova@0.19.4
  - @cloudoperators/juno-app-heureka@0.9.1

## 0.7.5

### Patch Changes

- Updated dependencies [ee9a9ce]
- Updated dependencies [62c1184]
- Updated dependencies [fe485e4]
- Updated dependencies [1ff669a]
  - @cloudoperators/juno-ui-components@5.5.0
  - @cloudoperators/juno-app-heureka@0.9.0
  - @cloudoperators/juno-app-doop@2.5.4
  - @cloudoperators/juno-app-supernova@0.19.3
  - @cloudoperators/juno-messages-provider@0.2.16

## 0.7.4

### Patch Changes

- Updated dependencies [55014f5]
  - @cloudoperators/juno-ui-components@5.4.0
  - @cloudoperators/juno-app-doop@2.5.3
  - @cloudoperators/juno-app-heureka@0.8.6
  - @cloudoperators/juno-app-supernova@0.19.2
  - @cloudoperators/juno-messages-provider@0.2.15

## 0.7.3

### Patch Changes

- Updated dependencies [5ae0f8c]
  - @cloudoperators/juno-k8s-client@1.1.1

## 0.7.2

### Patch Changes

- 9e9669f: When navigating to other app, do not copy url state of the previous app.
- Updated dependencies [1020d89]
- Updated dependencies [9e9669f]
  - @cloudoperators/juno-ui-components@5.3.0
  - @cloudoperators/juno-app-supernova@0.19.1
  - @cloudoperators/juno-app-doop@2.5.2
  - @cloudoperators/juno-app-heureka@0.8.5
  - @cloudoperators/juno-messages-provider@0.2.14

## 0.7.1

### Patch Changes

- 8a44efa: Supernova old url state is now converted to new URL state and for other apps tanstack router dependencies are updated.
- c2a617e: Update nginx.conf so the client side routing works.
- Updated dependencies [8a44efa]
- Updated dependencies [b7fe310]
  - @cloudoperators/juno-app-supernova@0.19.0
  - @cloudoperators/juno-app-heureka@0.8.4
  - @cloudoperators/juno-app-doop@2.5.1
  - @cloudoperators/juno-ui-components@5.2.0
  - @cloudoperators/juno-messages-provider@0.2.13

## 0.7.0

### Minor Changes

- 3589b0c: All apps support client side routing using tanstack router.

### Patch Changes

- 3f9fcbb: Added vulnerability counts per severity above the list
- Updated dependencies [3f9fcbb]
- Updated dependencies [3589b0c]
  - @cloudoperators/juno-app-heureka@0.8.3
  - @cloudoperators/juno-app-supernova@0.18.0
  - @cloudoperators/juno-app-doop@2.5.0

## 0.6.13

### Patch Changes

- 6ce69e4: feat(heureka): adds vulnerability details panel
- Updated dependencies [6ce69e4]
  - @cloudoperators/juno-app-heureka@0.8.2

## 0.6.12

### Patch Changes

- a87c074: feat(supernova): support absolute urls in playbook links
- 052b8b1: Skips an unstable test in FilterSelect component temporarily
- 0db8cd2: Skips all Filters related tests temporarily in Heureka
- e185313: Handles null values for a vulnerability severity
- Updated dependencies [40d8dd8]
- Updated dependencies [a87c074]
- Updated dependencies [1afa941]
- Updated dependencies [052b8b1]
- Updated dependencies [0db8cd2]
- Updated dependencies [e185313]
  - @cloudoperators/juno-k8s-client@1.1.0
  - @cloudoperators/juno-app-supernova@0.17.9
  - @cloudoperators/juno-app-heureka@0.8.1
  - @cloudoperators/juno-app-doop@2.4.8
  - @cloudoperators/juno-messages-provider@0.2.12
  - @cloudoperators/juno-oauth@1.4.9
  - @cloudoperators/juno-ui-components@5.1.1
  - @cloudoperators/juno-url-state-provider@3.0.5

## 0.6.11

### Patch Changes

- 6d972a5: Displays number of service image version instances in service details page (this count is also available in service image version details panel)
- cd2a9c7: Heureka: Add vulnerabilities list view
- 610e2e3: Updates types based on schema breaking changes to adjust severity filter type.
- Updated dependencies [92a17f7]
- Updated dependencies [6d972a5]
- Updated dependencies [cd2a9c7]
- Updated dependencies [610e2e3]
  - @cloudoperators/juno-ui-components@5.1.1
  - @cloudoperators/juno-app-heureka@0.8.0
  - @cloudoperators/juno-app-doop@2.4.8
  - @cloudoperators/juno-app-supernova@0.17.8
  - @cloudoperators/juno-messages-provider@0.2.12

## 0.6.10

### Patch Changes

- becdd90: The Greenhouse TeamMembership is being deprecated, the users assigned to a Team are now in the Team.status.members[].

## 0.6.9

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
  - @cloudoperators/juno-app-doop@2.4.7
  - @cloudoperators/juno-app-heureka@0.7.5
  - @cloudoperators/juno-app-supernova@0.17.7
  - @cloudoperators/juno-k8s-client@1.0.8
  - @cloudoperators/juno-messages-provider@0.2.11
  - @cloudoperators/juno-oauth@1.4.9
  - @cloudoperators/juno-ui-components@5.1.0
  - @cloudoperators/juno-url-state-provider@3.0.5

## 0.6.8

### Patch Changes

- 15ce372: Heureka now sanitizes URL search string which fixes the issue in the embedded mode where the app was unable to apply filters from the hased part of the URL.
- 5513d4b: Remove jn classname prefixes for Example, Greenhouse and Heureka
- Updated dependencies [15ce372]
- Updated dependencies [2da3003]
- Updated dependencies [1d30fb5]
- Updated dependencies [8d344a6]
- Updated dependencies [5513d4b]
  - @cloudoperators/juno-app-heureka@0.7.4
  - @cloudoperators/juno-url-state-provider@3.0.4
  - @cloudoperators/juno-messages-provider@0.2.10
  - @cloudoperators/juno-oauth@1.4.8
  - @cloudoperators/juno-ui-components@5.0.1
  - @cloudoperators/juno-app-supernova@0.17.6
  - @cloudoperators/juno-app-doop@2.4.6
  - @cloudoperators/juno-k8s-client@1.0.7

## 0.6.7

### Patch Changes

- 4dedb33: Upgrade to tailwind 4.0 and related changes
- Updated dependencies [01245c8]
- Updated dependencies [4dedb33]
- Updated dependencies [4dedb33]
  - @cloudoperators/juno-ui-components@5.0.0
  - @cloudoperators/juno-app-supernova@0.17.5
  - @cloudoperators/juno-app-heureka@0.7.3
  - @cloudoperators/juno-app-doop@2.4.5
  - @cloudoperators/juno-messages-provider@0.2.9

## 0.6.6

### Patch Changes

- 0c09a23: Patch greenhouse to get latest version of Heureka.
- Updated dependencies [45814a5]
  - @cloudoperators/juno-app-heureka@0.7.2

## 0.6.5

### Patch Changes

- 198dd13: Fix ComboBox Reset Behavior After Selection
- Updated dependencies [def4143]
- Updated dependencies [198dd13]
  - @cloudoperators/juno-app-heureka@0.7.1
  - @cloudoperators/juno-app-supernova@0.17.4
  - @cloudoperators/juno-app-doop@2.4.4

## 0.6.4

### Patch Changes

- 86e0be2: Upgrade doop extension
- b693d90: Heureka now supports filters in deeplinks.
- Updated dependencies [86e0be2]
- Updated dependencies [b693d90]
  - @cloudoperators/juno-app-doop@2.4.3
  - @cloudoperators/juno-app-heureka@0.7.0
  - @cloudoperators/juno-url-state-provider@3.0.3
  - @cloudoperators/juno-app-supernova@0.17.3

## 0.6.3

### Patch Changes

- Updated dependencies [5488568]
- Updated dependencies [6ef7f8d]
  - @cloudoperators/juno-ui-components@4.0.1
  - @cloudoperators/juno-app-doop@2.4.2
  - @cloudoperators/juno-app-heureka@0.6.2
  - @cloudoperators/juno-app-supernova@0.17.2
  - @cloudoperators/juno-messages-provider@0.2.8

## 0.6.2

### Patch Changes

- 7317372: Updates Supernova version
- Updated dependencies [7317372]
- Updated dependencies [7317372]
  - @cloudoperators/juno-messages-provider@0.2.7
  - @cloudoperators/juno-app-supernova@0.17.1
  - @cloudoperators/juno-app-doop@2.4.1
  - @cloudoperators/juno-app-heureka@0.6.1

## 0.6.1

### Patch Changes

- d68e81a: Fix markdown rendering errors after React 19 upgrade by aligning react-markdown and remark-gfm dependencies

## 0.6.0

### Minor Changes

- 3474c87: Changed suitable Selects to ComboBox

### Patch Changes

- 9dd8568: fix(heureka): removes unnecessary fields from getServices to improve performance
- 80a30d7: Heureka now supports basic deeplinks.
- 483d9ee: Update react version to 19.1.0
- Updated dependencies [483d9ee]
- Updated dependencies [3474c87]
- Updated dependencies [9dd8568]
- Updated dependencies [80a30d7]
- Updated dependencies [483d9ee]
  - @cloudoperators/juno-ui-components@4.0.0
  - @cloudoperators/juno-app-supernova@0.17.0
  - @cloudoperators/juno-app-heureka@0.6.0
  - @cloudoperators/juno-app-doop@2.4.0
  - @cloudoperators/juno-url-state-provider@3.0.2
  - @cloudoperators/juno-messages-provider@0.2.6
  - @cloudoperators/juno-k8s-client@1.0.7
  - @cloudoperators/juno-oauth@1.4.7

## 0.5.7

### Patch Changes

- 43d6aa0: Update vite to the latest version (v 6.3.5) to resolve dependency vulnarebilities
- Updated dependencies [cdae407]
- Updated dependencies [7230774]
- Updated dependencies [a9e8592]
- Updated dependencies [43d6aa0]
  - @cloudoperators/juno-ui-components@3.1.1
  - @cloudoperators/juno-url-state-provider@3.0.1
  - @cloudoperators/juno-messages-provider@0.2.5
  - @cloudoperators/juno-k8s-client@1.0.6
  - @cloudoperators/juno-oauth@1.4.6
  - @cloudoperators/juno-app-heureka@0.5.4
  - @cloudoperators/juno-app-doop@2.3.8
  - @cloudoperators/juno-app-supernova@0.16.7

## 0.5.6

### Patch Changes

- 3140768: Refactor Issue Count Handling and Add Total Counts per Service
- Updated dependencies [3140768]
  - @cloudoperators/juno-app-heureka@0.5.3

## 0.5.5

### Patch Changes

- 37e1bf4: Added a search bar to the issues list that allows users to filter issues by CVE name (primaryName).
- Updated dependencies [37e1bf4]
- Updated dependencies [403b5cd]
- Updated dependencies [67f53cb]
  - @cloudoperators/juno-app-heureka@0.5.2
  - @cloudoperators/juno-ui-components@3.1.0

## 0.5.4

### Patch Changes

- 52e148c: Refactors severity count related components
- ee1b3ab: Reorganize components files based on how they are imported.
- 85fe05e: Propagates authentication token to the extensions
- 6b5e878: - Rollback `url-state-provider` back to `v1.3.2`.
  - `url-state-provider` will now ignore Hashed(#) part of the URL while encoding/decoding query parameters.
  - Removed dependency of `url-state-provider-v1` in all internal applications.
- d50e279: Improve issue description truncation in ImageVersionIssueListItem
- 0d6c4e8: Closes image version details panel on reselect in Service Details page
- Updated dependencies [9ff1784]
- Updated dependencies [52e148c]
- Updated dependencies [ee1b3ab]
- Updated dependencies [4e8a5ef]
- Updated dependencies [f48439c]
- Updated dependencies [6b5e878]
- Updated dependencies [d50e279]
- Updated dependencies [0d6c4e8]
  - @cloudoperators/juno-ui-components@3.0.1
  - @cloudoperators/juno-app-heureka@0.5.1
  - @cloudoperators/juno-url-state-provider@3.0.0
  - @cloudoperators/juno-app-supernova@0.16.6
  - @cloudoperators/juno-app-doop@2.3.7

## 0.5.3

### Patch Changes

- 0403e89: Adds pagination and ordering to issues list
- 395a12a: adds an image version details info to service details page
- e5cf6b6: React 19 Upgrade. Phase 1 - Upgrade to React 18.3
- 527064c: Adds issues list to image version details panel
- ea088f6: Displays each count in a separate column within lists
- cdba61c: Upgrade to vite 6.2
- Updated dependencies [395a12a]
- Updated dependencies [0403e89]
- Updated dependencies [e2eb636]
- Updated dependencies [e5cf6b6]
- Updated dependencies [1a47422]
- Updated dependencies [02cb67a]
- Updated dependencies [527064c]
- Updated dependencies [ea088f6]
- Updated dependencies [cdba61c]
- Updated dependencies [1d4f57e]
- Updated dependencies [fd2529a]
- Updated dependencies [dfdfedd]
  - @cloudoperators/juno-app-heureka@0.5.0
  - @cloudoperators/juno-messages-provider@0.2.4
  - @cloudoperators/juno-ui-components@3.0.0
  - @cloudoperators/juno-app-supernova@0.16.5
  - @cloudoperators/juno-app-doop@2.3.6
  - @cloudoperators/juno-k8s-client@1.0.4
  - @cloudoperators/juno-oauth@1.4.5

## 0.5.2

### Patch Changes

- e4f5190: Adds service overview panel to heureka
- fe0b5cf: Replace usage of sapcc-k8sclient with juno-k8s-client + Fix some ts errors and warnings
- 6d664e8: Add store and service details page to heureka
- 23b5bc9: Update heureka dependency
- cde9cb5: Update vite version to 6.0
- Updated dependencies [e4f5190]
- Updated dependencies [f1463a6]
- Updated dependencies [2bd7610]
- Updated dependencies [fe0b5cf]
- Updated dependencies [0110f7b]
- Updated dependencies [6d664e8]
- Updated dependencies [0eb6d9e]
- Updated dependencies [2277a23]
- Updated dependencies [cde9cb5]
- Updated dependencies [23b5bc9]
  - @cloudoperators/juno-app-heureka@0.4.0
  - @cloudoperators/juno-k8s-client@1.0.3
  - @cloudoperators/juno-ui-components@2.39.0
  - @cloudoperators/juno-messages-provider@0.2.3
  - @cloudoperators/juno-oauth@1.4.4
  - @cloudoperators/juno-app-doop@2.3.5

## 0.5.1

### Patch Changes

- 9609183: Release Greenhouse with new version of Heureka
- Updated dependencies [135cae5]
- Updated dependencies [f2f264f]
  - @cloudoperators/juno-app-heureka@0.3.3

## 0.5.0

### Minor Changes

- cbd4ce7: Plugin admin can now filter pluginConfigurationItems

### Patch Changes

- Updated dependencies [106c2a4]
- Updated dependencies [99baa5f]
  - @cloudoperators/juno-ui-components@2.38.2
  - @cloudoperators/juno-app-heureka@0.3.1

## 0.4.2

### Patch Changes

- d1c4573: Fix greenhouse org admin change
- Updated dependencies [e990a1d]
  - @cloudoperators/juno-app-doop@2.3.4

## 0.4.1

### Patch Changes

- 58925a1: Move all greenhouse to TS
- Updated dependencies [43fc5b7]
- Updated dependencies [fe294e9]
- Updated dependencies [4834d12]
- Updated dependencies [188ece2]
  - @cloudoperators/juno-ui-components@2.38.0
  - @cloudoperators/juno-oauth@1.4.2
  - @cloudoperators/juno-app-supernova@0.16.2
  - @cloudoperators/juno-app-heureka@2.11.4

## 0.4.0

### Minor Changes

- 56ef4da: Cleanup. Refactoring clear separation of mock, token and oidc session.Enhancements to dynamically determine the organization based on application properties or URL parameters

### Patch Changes

- Updated dependencies [b3be0d7]
  - @cloudoperators/juno-app-supernova@0.16.0

## 0.3.12

### Patch Changes

- 0e7b79e: Sync Greenhouse with the libraries

## 0.3.11

### Patch Changes

- d07a3cb: Add Default Vulnerability Filter to issueMatches entity and renames tab to Vulnerabilities instead of Issues
- Updated dependencies [d07a3cb]
- Updated dependencies [3c6ad30]
- Updated dependencies [3471a77]
- Updated dependencies [87d57d7]
  - @cloudoperators/juno-app-heureka@2.11.3
  - @cloudoperators/juno-ui-components@2.35.0

## 0.3.10

### Patch Changes

- 975a7d9: Updates service details query
- Updated dependencies [975a7d9]
  - @cloudoperators/juno-app-heureka@2.11.2

## 0.3.9

### Patch Changes

- 2d8da8a: This updates services query based on some minor API changes
- Updated dependencies [2d8da8a]
  - @cloudoperators/juno-app-heureka@2.11.1

## 0.3.8

### Patch Changes

- 0191ac6: Refine wording to enhance clarity of the UI displayed info.
- Updated dependencies [8e6e94d]
- Updated dependencies [385ebcf]
- Updated dependencies [b99caff]
- Updated dependencies [5d186c7]
- Updated dependencies [f25740e]
- Updated dependencies [0191ac6]
  - @cloudoperators/juno-ui-components@2.33.0
  - @cloudoperators/juno-app-supernova@0.14.5
  - @cloudoperators/juno-app-doop@2.3.3
  - @cloudoperators/juno-app-heureka@2.11.0

## 0.3.7

### Patch Changes

- b1503ed: Decouple juno-utils mocking logic
- 8615024: Replace useEndlessScrollList from utils to ui-componetns and utils deprecation
- Updated dependencies [b1503ed]
- Updated dependencies [a0ee034]
- Updated dependencies [8615024]
  - @cloudoperators/juno-app-doop@2.3.2
  - @cloudoperators/juno-ui-components@2.32.0
  - @cloudoperators/juno-app-supernova@0.14.4

## 0.3.6

### Patch Changes

- a6789db: This change corrects URL state handling for filter property
- Updated dependencies [a6789db]
  - @cloudoperators/juno-app-heureka@2.10.1

## 0.3.5

### Patch Changes

- 3810a93: add support_group only if supportGroups exists and is an array
- Updated dependencies [b1a5eb1]
- Updated dependencies [c9190d0]
- Updated dependencies [879812b]
- Updated dependencies [18ebaba]
  - @cloudoperators/juno-ui-components@2.30.0
  - @cloudoperators/juno-app-supernova@0.14.3

## 0.3.4

### Patch Changes

- eea5de6: The pagination is added to the list of component instances for a selected service on the service details page.
- Updated dependencies [63a951c]
- Updated dependencies [5a4e3d1]
- Updated dependencies [7cb142d]
- Updated dependencies [eea5de6]
- Updated dependencies [a278544]
  - @cloudoperators/juno-ui-components@2.29.0
  - @cloudoperators/juno-app-heureka@2.10.0

## 0.3.3

### Patch Changes

- 3ee03d3: harmonizes filter names across different views
- Updated dependencies [d4167c9]
- Updated dependencies [3e225b9]
- Updated dependencies [3ee03d3]
- Updated dependencies [a304189]
- Updated dependencies [02f06a1]
  - @cloudoperators/juno-ui-components@2.28.0
  - @cloudoperators/juno-app-heureka@2.9.2

## 0.3.2

### Patch Changes

- fb9146a: migrate greenhouse to vite and adjust all dependent apps to export needed entrypoints
- Updated dependencies [f6f054f]
- Updated dependencies [4bcff19]
- Updated dependencies [28a8d38]
- Updated dependencies [fb9146a]
- Updated dependencies [fb9146a]
  - @cloudoperators/juno-ui-components@2.27.0
  - @cloudoperators/juno-app-supernova@0.14.2
  - @cloudoperators/juno-app-heureka@2.9.1
  - @cloudoperators/juno-app-doop@2.3.1

## 0.3.1

### Patch Changes

- 95d921f: Make web workers in supernova inline which allows it to run in greenhouse
- c3ab492: This fixes the embedded prop handling, ensuring it is passed correctly to AppShell.
- 8d58eb9: Added some ux improvements and omment out the component view as it does not have much helpful info for the current data set.
- e1eac39: Improved overall performance of Services and IssueMatches views by optimizing the underlying GraphQL queries
- 5746eee: Customized search placeholder for IssueMatches and Services views in heureka
- Updated dependencies [f307966]
- Updated dependencies [bcb45f5]
- Updated dependencies [4a9e17a]
- Updated dependencies [3ec48c0]
- Updated dependencies [3e21132]
- Updated dependencies [436f35a]
- Updated dependencies [24fec5c]
- Updated dependencies [aaea462]
  - @cloudoperators/juno-ui-components@2.25.0

## 0.3.0

### Minor Changes

- 1863738: consolidates all admin applications into a unified structure under the core-apps module. By grouping these admin apps together, we simplify the codebase, enhance maintainability, and enable better modular loading of core functionalities.

### Patch Changes

- Updated dependencies [97b08cb]
- Updated dependencies [bdee402]
  - @cloudoperators/juno-ui-components@2.24.0

## 0.2.5

### Patch Changes

- d13f774: Adds temporary fix to forward default initial filters to the applications (plugins)
- Updated dependencies [aa185b4]
- Updated dependencies [4ded874]
  - @cloudoperators/juno-ui-components@2.23.0

## 0.2.4

### Patch Changes

- 98070aa: Fixes issue with details panel being stuck in loading state when reloading the app while the panel is open
- c152995: Ux improvement: Removed NavEntries folder and related controls; introduced CustomAppShell to manage TopNavigation within AppShell.
- Updated dependencies [73f55e0]
- Updated dependencies [44e88bf]
- Updated dependencies [aa0bc95]
  - @cloudoperators/juno-ui-components@2.22.0

## 0.2.3

### Patch Changes

- 139621e: Optimized the data fetching for main views in Heureka to improve performance with large datasets (millions of issues). This change splits the fetch requests for all three views (IssueMatches, Services, and Components) by separating the total count and page info queries from the main data queries.

## 0.2.2

### Patch Changes

- 828f906: Restore demo user support
- Updated dependencies [68e3984]
- Updated dependencies [8c3d471]
- Updated dependencies [e27e340]
- Updated dependencies [59c00bb]
  - @cloudoperators/juno-ui-components@2.21.0

## 0.2.1

### Patch Changes

- 9812092: Use the latests version of supernova
- Updated dependencies [4ad82f4]
  - @cloudoperators/juno-ui-components@2.20.0

## 0.2.0

### Minor Changes

- 68a3e99: Migrated the Greenhouse Dashboard and all dependent apps into the Juno repository for streamlined management and integration. All dependent apps have been relocated under the new structure.
