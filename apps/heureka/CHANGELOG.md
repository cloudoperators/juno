# heureka

## 1.1.33

### Patch Changes

- Updated dependencies [37d3354]
  - @cloudoperators/juno-ui-components@9.13.1

## 1.1.32

### Patch Changes

- Updated dependencies [3e27c76]
- Updated dependencies [3e27c76]
  - @cloudoperators/juno-ui-components@9.13.0

## 1.1.31

### Patch Changes

- Updated dependencies [cdc657b]
  - @cloudoperators/juno-ui-components@9.12.0

## 1.1.30

### Patch Changes

- Updated dependencies [c4f9f59]
- Updated dependencies [ca8b6a9]
- Updated dependencies [8af109e]
- Updated dependencies [6b269c1]
  - @cloudoperators/juno-ui-components@9.11.0

## 1.1.29

### Patch Changes

- b552bb4: Show a 404 "Page Not Found" status for unmatched routes instead of a plain "Not found" string.
- Updated dependencies [b552bb4]
  - @cloudoperators/greenhouse-core@0.2.3

## 1.1.28

### Patch Changes

- Updated dependencies [858e274]
  - @cloudoperators/juno-ui-components@9.10.1

## 1.1.27

### Patch Changes

- b3d8a3f: Build the TanStack router per mount so a plugin restores its sub-route when navigating away and back.
- Updated dependencies [6633d54]
- Updated dependencies [c8bbbd8]
  - @cloudoperators/greenhouse-core@0.2.2
  - @cloudoperators/juno-ui-components@9.10.0

## 1.1.26

### Patch Changes

- Updated dependencies [4afc2c5]
- Updated dependencies [b808e6b]
  - @cloudoperators/juno-url-state-provider@3.0.13
  - @cloudoperators/juno-ui-components@9.9.2

## 1.1.25

### Patch Changes

- Updated dependencies [f109123]
  - @cloudoperators/juno-ui-components@9.9.1

## 1.1.24

### Patch Changes

- Updated dependencies [485fd71]
  - @cloudoperators/greenhouse-core@0.2.1

## 1.1.23

### Patch Changes

- 46600d6: refactor(heureka): adopt the shared Greenhouse plugin contract

  `src/index.tsx` collapses to the two-line `export const plugin = createPlugin(App)` pattern — the hand-written `createRoot` / mount / unmount dance and the local `Options` type are gone. `src/types/index.d.ts` is a tiny `declare module { export const plugin: Plugin }` so the host's dynamic `await import(...)` is typed. `@cloudoperators/greenhouse-core` is now a runtime dependency. No behaviour change.

- Updated dependencies [68fc3fb]
- Updated dependencies [46600d6]
  - @cloudoperators/juno-ui-components@9.9.0
  - @cloudoperators/greenhouse-core@0.2.0

## 1.1.22

### Patch Changes

- Updated dependencies [d066076]
  - @cloudoperators/juno-ui-components@9.8.0

## 1.1.21

### Patch Changes

- Updated dependencies [4c952c8]
- Updated dependencies [322b388]
- Updated dependencies [67e7695]
  - @cloudoperators/juno-ui-components@9.7.2

## 1.1.20

### Patch Changes

- Updated dependencies [d72bd2f]
  - @cloudoperators/juno-ui-components@9.7.1

## 1.1.19

### Patch Changes

- Updated dependencies [e103754]
- Updated dependencies [2c6a280]
  - @cloudoperators/juno-ui-components@9.7.0

## 1.1.18

### Patch Changes

- 4bea2c7: Migrate to modern JSX transform (react-jsx). Switch tsconfig from `"jsx": "react"` to `"jsx": "react-jsx"` so the compiler auto-injects the JSX runtime, removing the need for `import React from 'react'` in every JSX file.
- 2a55a2a: Replace dotenv with JSON config for codegen. Remove @types/node and dotenv dependencies by switching GraphQL code generation from .env to codegen.config.json configuration.
- Updated dependencies [b36e805]
- Updated dependencies [b7ef8b8]
- Updated dependencies [a455f60]
- Updated dependencies [324f81a]
  - @cloudoperators/juno-ui-components@9.6.0

## 1.1.17

### Patch Changes

- 8e22aa1: Release packages that failed to publish due to invalid changeset flags

  These packages were version bumped in PR #2000 but failed to publish to npm due to invalid flags in the release script. This patch changeset ensures they will be properly published in the next release cycle with the corrected publish command.

- Updated dependencies [8e22aa1]
  - @cloudoperators/greenhouse-auth-provider@1.0.5
  - @cloudoperators/juno-ui-components@9.5.1
  - @cloudoperators/juno-url-state-provider@3.0.12

## 1.1.16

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
  - @cloudoperators/greenhouse-auth-provider@1.0.4
  - @cloudoperators/juno-url-state-provider@3.0.11

## 1.1.15

### Patch Changes

- 60fe4fc: Upgraded @tanstack/react-router to v1.170.36 and fixed error handling to accommodate the new ErrorComponentProps type where error is now typed as unknown instead of Error.
- Updated dependencies [8869803]
  - @cloudoperators/juno-ui-components@9.4.2

## 1.1.14

### Patch Changes

- 79b2baa: Add "Change Severity" action to vulnerability rows on the image details page. Users can now rescore a vulnerability's severity level by selecting a new severity from a dropdown, alongside the existing False Positive, Accept Risk, and Mitigate Manually actions.
- d9209cd: fix(heureka): correct numeric searchTerm URL param to string in search box
- Updated dependencies [1f68296]
- Updated dependencies [fe3f4e2]
  - @cloudoperators/juno-ui-components@9.4.1

## 1.1.13

### Patch Changes

- 142d743: Migrate Heureka ESLint config from `juno-typescript.mjs` to `vite-react-ts.mjs`. Fixes all TypeScript linting violations surfaced by the stricter config: typed cache callbacks, explicit `void` on fire-and-forget navigations, proper async function signatures, and removal of all legacy rule workarounds.
- Updated dependencies [fbdd98e]
- Updated dependencies [c295413]
- Updated dependencies [11f6bc0]
  - @cloudoperators/juno-ui-components@9.4.0

## 1.1.12

### Patch Changes

- Updated dependencies [48dd344]
- Updated dependencies [004c31a]
- Updated dependencies [93b60e6]
- Updated dependencies [0a81007]
  - @cloudoperators/juno-ui-components@9.3.0

## 1.1.11

### Patch Changes

- f2f7fde: Updated pnpm, storybook and override postcss
- Updated dependencies [9e069b7]
- Updated dependencies [0e59fc8]
- Updated dependencies [1830872]
- Updated dependencies [b736c03]
- Updated dependencies [cf79a1f]
- Updated dependencies [3a9760d]
  - @cloudoperators/juno-ui-components@9.2.0

## 1.1.10

### Patch Changes

- Updated dependencies [9033fcd]
- Updated dependencies [aab4de3]
- Updated dependencies [21013be]
  - @cloudoperators/juno-ui-components@9.1.0

## 1.1.9

### Patch Changes

- Updated dependencies [72b2ba6]
- Updated dependencies [f5ee711]
  - @cloudoperators/juno-ui-components@9.0.1

## 1.1.8

### Patch Changes

- Updated dependencies [96ecfe1]
  - @cloudoperators/juno-ui-components@9.0.0

## 1.1.7

### Patch Changes

- Updated dependencies [ba2d9ae]
- Updated dependencies [2a5c77e]
- Updated dependencies [b6f1f3b]
- Updated dependencies [2bc74cc]
- Updated dependencies [2bc74cc]
- Updated dependencies [84a6051]
- Updated dependencies [92319d7]
  - @cloudoperators/juno-ui-components@8.1.0

## 1.1.6

### Patch Changes

- 1c09e1a: Improves UX consistency across the Heureka app by replacing Pill components with Badges in service and image detail views, renaming columns for clarity, ensuring DataGrids show `—` instead of empty cells when no data is available, and replacing DataGrid with the semantic DescriptionList component in service, image, and image version detail pages.
- Updated dependencies [1a99afb]
- Updated dependencies [0e1f1d6]
- Updated dependencies [d09aeff]
  - @cloudoperators/juno-ui-components@8.0.0

## 1.1.5

### Patch Changes

- Updated dependencies [f401418]
  - @cloudoperators/juno-ui-components@7.0.0

## 1.1.4

### Patch Changes

- 0e11c6e: Updated jsdom from 26.1.0 to 29.1.1 and updated Node.js engine requirement to >=20.19.0 to match jsdom's requirements.
- 1ce58f0: Add Mitigate Manually action to vulnerability rows. Users can now mark a CVE as manually mitigated from the popup menu in both the Active and Remediated vulnerability tabs. The CVE moves to the Remediated tab immediately and can be reverted via the Remediation History Panel.
- b2844e4: Wire Jira ticket to dedicated url field in createRemediation for risk acceptance, replacing the description-prefix workaround. Surface the ticket in a new "Source Ticket" column in the remediations history panel with improved date formatting and empty-value handling.
- Updated dependencies [0e11c6e]
- Updated dependencies [374c671]
- Updated dependencies [44f2140]
- Updated dependencies [c29127f]
  - @cloudoperators/juno-url-state-provider@3.0.10
  - @cloudoperators/juno-ui-components@6.5.0

## 1.1.3

### Patch Changes

- 4ef8a72: Adds risk acceptance remediation action
- ed9353f: Update tanstack dependencies to latest version
- Updated dependencies [6ce5352]
- Updated dependencies [ed9353f]
- Updated dependencies [f1e2c7b]
- Updated dependencies [9eaed28]
- Updated dependencies [07a0bf8]
  - @cloudoperators/juno-ui-components@6.4.0
  - @cloudoperators/greenhouse-auth-provider@1.0.3
  - @cloudoperators/juno-url-state-provider@3.0.9

## 1.1.2

### Patch Changes

- f0e8ddc: Upgraded Vite from 7.x to 8.0.10 and TypeScript from 5.x to 6.0.2 across all packages and apps.
- Updated dependencies [031af0b]
- Updated dependencies [f0e8ddc]
- Updated dependencies [377981a]
  - @cloudoperators/juno-ui-components@6.3.1
  - @cloudoperators/greenhouse-auth-provider@1.0.3
  - @cloudoperators/juno-url-state-provider@3.0.9

## 1.1.1

### Patch Changes

- Updated dependencies [9ea760e]
  - @cloudoperators/juno-ui-components@6.3.0

## 1.1.0

### Minor Changes

- 43695db: Enables authentication support for Heureka and improves false positive remediation UX: inline spinner feedback during API operations, timed success messages, proper error display without unhandled exceptions, auth user ID scoped to embedded mode, and instant tab updates after mark FP or revert using the remediations query as an override on top of status filters.

  Fix `greenhouse-auth-provider` bundling React into its output by adding `rollupOptions.external` to the Vite build config. React is a peer dependency and must not be included in the bundle to avoid multiple React instance conflicts in micro-frontend architectures.

### Patch Changes

- Updated dependencies [43695db]
  - @cloudoperators/greenhouse-auth-provider@1.0.2

## 1.0.6

### Patch Changes

- b4bc2c2: Fix high vulnerabilities related to transitive dependencies `picomatch` by upgrading root project dependencies and where not possible, locking `picomatch` at versions without vulnerabilities.
- Updated dependencies [078d641]
- Updated dependencies [b4bc2c2]
- Updated dependencies [f69e63e]
  - @cloudoperators/juno-ui-components@6.2.1
  - @cloudoperators/greenhouse-auth-provider@1.0.1
  - @cloudoperators/juno-url-state-provider@3.0.8

## 1.0.5

### Patch Changes

- 8a6d495: Bump eslint version to fix high vulnerabilities related to transitive npm dependency `flatted`.
- e5deade: Optimize plugin loading with dynamic imports and improve navigation between plugins. Plugins now load on-demand instead of being bundled upfront, reducing initial bundle size by 66%. Added module caching to eliminate loading spinners on return visits. Fixed URL state pollution when switching between plugins using TanStack Router's remountDeps. Also filters plugins server-side to fetch only UI plugins.
- Updated dependencies [b7becbc]
- Updated dependencies [51dfc1c]
- Updated dependencies [dac772c]
  - @cloudoperators/juno-ui-components@6.2.0
  - @cloudoperators/greenhouse-auth-provider@1.0.0
  - @cloudoperators/juno-url-state-provider@3.0.7

## 1.0.4

### Patch Changes

- Updated dependencies [11eabd6]
  - @cloudoperators/juno-ui-components@6.1.3

## 1.0.3

### Patch Changes

- c6ab015: Upgrade @vitest/ui to 4.1.0
- 4bbfb0e: Improve ErrorMessage type safety.
- Updated dependencies [68ba389]
  - @cloudoperators/juno-ui-components@6.1.2

## 1.0.2

### Patch Changes

- 2f84dbf: Introduces a new authentication provider package that enables secure, read-only authentication state sharing between the Greenhouse shell app and plugins.

## 1.0.1

### Patch Changes

- Updated dependencies [aff8f05]
- Updated dependencies [6b26feb]
  - @cloudoperators/juno-ui-components@6.1.1

## 1.0.0

### Major Changes

- 48156b0: Adds false positive remediation on the image details page with create and revert. Introduces image version details page to show deployment locations for each image version.

### Patch Changes

- 359d33c: Makes route search validation Zod v4–ready (filter by prefix before parse) and upgrade zod to v4
- Updated dependencies [6246658]
- Updated dependencies [6a3c001]
- Updated dependencies [ce5ee1f]
- Updated dependencies [787458b]
  - @cloudoperators/juno-ui-components@6.1.0

## 0.9.16

### Patch Changes

- 0d62d35: Adds image details page and removes image details panel
- Updated dependencies [b886342]
- Updated dependencies [ccedd57]
- Updated dependencies [129754c]
  - @cloudoperators/juno-ui-components@6.0.0

## 0.9.15

### Patch Changes

- 0ebf229: implements API-Side Vulnerability Search for Service Images
- Updated dependencies [8dbe8e1]
  - @cloudoperators/juno-ui-components@5.12.0

## 0.9.14

### Patch Changes

- eafad00: migrates from an imageVersion centric to an image centric views in support group member journey
- 0d19596: upgrades apollo client to v4 with all necessary code changes
- Updated dependencies [d73d9a2]
  - @cloudoperators/juno-ui-components@5.11.0

## 0.9.13

### Patch Changes

- a8d78e5: Replace Badge with Icon component in SeverityCount for better icon and color control
- Updated dependencies [fbbe5ad]
  - @cloudoperators/juno-ui-components@5.10.0

## 0.9.12

### Patch Changes

- Updated dependencies [3c0478b]
  - @cloudoperators/juno-ui-components@5.9.1

## 0.9.11

### Patch Changes

- Updated dependencies [8ea0089]
  - @cloudoperators/juno-ui-components@5.9.0

## 0.9.10

### Patch Changes

- Updated dependencies [25a91ac]
  - @cloudoperators/juno-ui-components@5.8.2

## 0.9.9

### Patch Changes

- Updated dependencies [86e6188]
  - @cloudoperators/juno-ui-components@5.8.1

## 0.9.8

### Patch Changes

- 6b45b16: Heureka now gracefully handles fatal errors which would prevent app layout from being invisible.

## 0.9.7

### Patch Changes

- Updated dependencies [2125722]
- Updated dependencies [42ad17d]
  - @cloudoperators/juno-ui-components@5.8.0
  - @cloudoperators/juno-messages-provider@0.2.20

## 0.9.6

### Patch Changes

- f82caaa: Removed `luxon`, `@lodash` and `@types/lodash` dependencies.
- Updated dependencies [f82caaa]
  - @cloudoperators/juno-ui-components@5.7.1
  - @cloudoperators/juno-messages-provider@0.2.19

## 0.9.5

### Patch Changes

- 5931aab: Update tanstack router to fix issue where the basepath would be overwritten while redirection.

## 0.9.4

### Patch Changes

- f8b9234: Implements initial filter URL synchronization with removable filter pills and adds context store to prevent re-application during tab navigation.
- Updated dependencies [0cf6a97]
- Updated dependencies [d3f9442]
  - @cloudoperators/juno-ui-components@5.7.0
  - @cloudoperators/juno-messages-provider@0.2.18

## 0.9.3

### Patch Changes

- e53d025: Removed unused dependencies.
- Updated dependencies [e53d025]
  - @cloudoperators/juno-url-state-provider@3.0.7

## 0.9.2

### Patch Changes

- Updated dependencies [900b0be]
  - @cloudoperators/juno-ui-components@5.6.0
  - @cloudoperators/juno-messages-provider@0.2.17

## 0.9.1

### Patch Changes

- 071ad50: `org` url search param is retained when navigating among pages.
- Updated dependencies [071ad50]
  - @cloudoperators/juno-url-state-provider@3.0.6

## 0.9.0

### Minor Changes

- 62c1184: Update severity icons.

### Patch Changes

- Updated dependencies [ee9a9ce]
- Updated dependencies [fe485e4]
- Updated dependencies [1ff669a]
  - @cloudoperators/juno-ui-components@5.5.0
  - @cloudoperators/juno-messages-provider@0.2.16

## 0.8.6

### Patch Changes

- Updated dependencies [55014f5]
  - @cloudoperators/juno-ui-components@5.4.0
  - @cloudoperators/juno-messages-provider@0.2.15

## 0.8.5

### Patch Changes

- Updated dependencies [1020d89]
  - @cloudoperators/juno-ui-components@5.3.0
  - @cloudoperators/juno-messages-provider@0.2.14

## 0.8.4

### Patch Changes

- 8a44efa: Supernova old url state is now converted to new URL state and for other apps tanstack router dependencies are updated.
- Updated dependencies [b7fe310]
  - @cloudoperators/juno-ui-components@5.2.0
  - @cloudoperators/juno-messages-provider@0.2.13

## 0.8.3

### Patch Changes

- 3f9fcbb: Added vulnerability counts per severity above the list

## 0.8.2

### Patch Changes

- 6ce69e4: feat(heureka): adds vulnerability details panel

## 0.8.1

### Patch Changes

- 1afa941: Upgraded license-checker-rseidelsohn to `4.4.2` (latest) and and eslint to `9.31.0` (latest)
- 052b8b1: Skips an unstable test in FilterSelect component temporarily
- 0db8cd2: Skips all Filters related tests temporarily in Heureka
- e185313: Handles null values for a vulnerability severity
  - @cloudoperators/juno-messages-provider@0.2.12
  - @cloudoperators/juno-ui-components@5.1.1
  - @cloudoperators/juno-url-state-provider@3.0.5

## 0.8.0

### Minor Changes

- cd2a9c7: Heureka: Add vulnerabilities list view

### Patch Changes

- 6d972a5: Displays number of service image version instances in service details page (this count is also available in service image version details panel)
- 610e2e3: Updates types based on schema breaking changes to adjust severity filter type.
- Updated dependencies [92a17f7]
  - @cloudoperators/juno-ui-components@5.1.1
  - @cloudoperators/juno-messages-provider@0.2.12

## 0.7.5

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

## 0.7.4

### Patch Changes

- 15ce372: Heureka now sanitizes URL search string which fixes the issue in the embedded mode where the app was unable to apply filters from the hased part of the URL.
- 2da3003: - Update typescript version to the latest v.5.8.3
  - Update typescript definitions for node
- 1d30fb5: Fix jsdom css parsing error (update jsdom dependencies)
- 5513d4b: Remove jn classname prefixes for Example, Greenhouse and Heureka
- Updated dependencies [2da3003]
- Updated dependencies [1d30fb5]
- Updated dependencies [8d344a6]
  - @cloudoperators/juno-url-state-provider@3.0.4
  - @cloudoperators/juno-messages-provider@0.2.10
  - @cloudoperators/juno-ui-components@5.0.1

## 0.7.3

### Patch Changes

- 4dedb33: Upgrade to tailwind 4.0 and related changes
- Updated dependencies [01245c8]
- Updated dependencies [4dedb33]
  - @cloudoperators/juno-ui-components@5.0.0
  - @cloudoperators/juno-messages-provider@0.2.9

## 0.7.2

### Patch Changes

- 45814a5: Remove unnecessary message in service detail page when there is no image version selected.

## 0.7.1

### Patch Changes

- def4143: Heureka static bundle now allows to change appProps.json URL based on the target environment.
- 198dd13: Fix ComboBox Reset Behavior After Selection

## 0.7.0

### Minor Changes

- b693d90: Heureka now supports filters in deeplinks.

### Patch Changes

- Updated dependencies [b693d90]
  - @cloudoperators/juno-url-state-provider@3.0.3

## 0.6.2

### Patch Changes

- Updated dependencies [5488568]
- Updated dependencies [6ef7f8d]
  - @cloudoperators/juno-ui-components@4.0.1
  - @cloudoperators/juno-messages-provider@0.2.8

## 0.6.1

### Patch Changes

- Updated dependencies [7317372]
  - @cloudoperators/juno-messages-provider@0.2.7

## 0.6.0

### Minor Changes

- 3474c87: Changed suitable Selects to ComboBox
- 80a30d7: Heureka now supports basic deeplinks.

### Patch Changes

- 9dd8568: fix(heureka): removes unnecessary fields from getServices to improve performance
- 483d9ee: Update react version to 19.1.0
- Updated dependencies [483d9ee]
- Updated dependencies [483d9ee]
  - @cloudoperators/juno-ui-components@4.0.0
  - @cloudoperators/juno-messages-provider@0.2.6

## 0.5.4

### Patch Changes

- 43d6aa0: Update vite to the latest version (v 6.3.5) to resolve dependency vulnarebilities
- Updated dependencies [cdae407]
- Updated dependencies [7230774]
- Updated dependencies [a9e8592]
- Updated dependencies [43d6aa0]
  - @cloudoperators/juno-ui-components@3.1.1
  - @cloudoperators/juno-messages-provider@0.2.5

## 0.5.3

### Patch Changes

- 3140768: Refactor Issue Count Handling and Add Total Counts per Service

## 0.5.2

### Patch Changes

- 37e1bf4: Added a search bar to the issues list that allows users to filter issues by CVE name (primaryName).
- 403b5cd: - Remove headlessui float and update headlessui to 2.1.10
  - Fix unit tests
- Updated dependencies [403b5cd]
- Updated dependencies [67f53cb]
  - @cloudoperators/juno-ui-components@3.1.0

## 0.5.1

### Patch Changes

- 52e148c: Refactors severity count related components
- ee1b3ab: Reorganize components files based on how they are imported.
- d50e279: Improve issue description truncation in ImageVersionIssueListItem
- 0d6c4e8: Closes image version details panel on reselect in Service Details page
- Updated dependencies [9ff1784]
- Updated dependencies [4e8a5ef]
- Updated dependencies [f48439c]
  - @cloudoperators/juno-ui-components@3.0.1

## 0.5.0

### Minor Changes

- 395a12a: adds service image version details into service details page
- 0403e89: Adds pagination and ordering to issues list
- 527064c: Adds issues list to image version details panel

### Patch Changes

- e2eb636: IssueCounts filtering has been enhanced to include a new option for filtering by ServiceOwner ID and name.
- 1a47422: Fixes spaces in breadcrumb and services list pills
- ea088f6: Displays each count in a separate column within lists
- cdba61c: Upgrade to vite 6.2
- 1d4f57e: Generalizes classes to highlight lists on hover and applies the class to all lists
- fd2529a: Creates a standalone component to display issue counts
- dfdfedd: Fixes the issue of missing current filters when using service
- Updated dependencies [e5cf6b6]
- Updated dependencies [02cb67a]
- Updated dependencies [cdba61c]
  - @cloudoperators/juno-messages-provider@0.2.4
  - @cloudoperators/juno-ui-components@3.0.0

## 0.4.0

### Minor Changes

- e4f5190: Adds service overview panel to heureka
- 6d664e8: Add store and service details page to heureka

### Patch Changes

- 2bd7610: Changes details access within services list from icon to button for better clarity
- cde9cb5: Update vite version to 6.0
- 23b5bc9: Adds missing information to Services page
- Updated dependencies [2277a23]
- Updated dependencies [cde9cb5]
  - @cloudoperators/juno-ui-components@2.39.0
  - @cloudoperators/juno-messages-provider@0.2.3

## 0.3.3

### Patch Changes

- 135cae5: Adds initialFilters support group as default filter in services
- f2f264f: Make the `Services` and `Issues` component types more explicit by defining props explicitly instead of implicit. Also, migrate away from `React.FC` as it is no longer the recommended approach.

## 0.3.2

### Patch Changes

- 5116cbd: Ensures app mounts correctly with props object

## 0.3.1

### Patch Changes

- 99baa5f: Fixes broken pagination due to API change in Heureka backend.
- Updated dependencies [106c2a4]
  - @cloudoperators/juno-ui-components@2.38.2

## 0.3.0

### Minor Changes

- b087de1: Services view now lists all services and allows to filter these

## 0.2.1

### Patch Changes

- 150b32d: adjust node and npm deps that the version is open to the top
- Updated dependencies [150b32d]
  - @cloudoperators/juno-messages-provider@0.2.2
  - @cloudoperators/juno-ui-components@2.38.1

## 0.2.0

### Minor Changes

- ad03fff: The app is now able to communicate with the GraphQL backend.

## 0.1.0

### Minor Changes

- 57e835e: Initialise new Heureka app.

### Patch Changes

- Updated dependencies [c450e60]
  - @cloudoperators/juno-ui-components@2.37.0
