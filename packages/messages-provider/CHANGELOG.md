# @cloudoperators/juno-messages-provider

## 0.2.68

### Patch Changes

- Updated dependencies [37d3354]
  - @cloudoperators/juno-ui-components@9.13.1

## 0.2.67

### Patch Changes

- Updated dependencies [3e27c76]
- Updated dependencies [3e27c76]
  - @cloudoperators/juno-ui-components@9.13.0

## 0.2.66

### Patch Changes

- Updated dependencies [cdc657b]
  - @cloudoperators/juno-ui-components@9.12.0

## 0.2.65

### Patch Changes

- Updated dependencies [c4f9f59]
- Updated dependencies [ca8b6a9]
- Updated dependencies [8af109e]
- Updated dependencies [6b269c1]
  - @cloudoperators/juno-ui-components@9.11.0

## 0.2.64

### Patch Changes

- Updated dependencies [858e274]
  - @cloudoperators/juno-ui-components@9.10.1

## 0.2.63

### Patch Changes

- 6633d54: fix(message-provider): standardize react peer range on ^19.1.0

  Change the `react` and `react-dom` peerDependencies from the exact `19.3.1` pin to
  `^19.1.0`, matching `@cloudoperators/juno-ui-components` and the other Greenhouse
  provider packages. Consumers are no longer forced to resolve one exact React patch
  version; any React 19.1+ satisfies the contract. Callers already on React 19.1+ are
  unaffected.

- Updated dependencies [c8bbbd8]
  - @cloudoperators/juno-ui-components@9.10.0

## 0.2.62

### Patch Changes

- Updated dependencies [b808e6b]
  - @cloudoperators/juno-ui-components@9.9.2

## 0.2.61

### Patch Changes

- Updated dependencies [f109123]
  - @cloudoperators/juno-ui-components@9.9.1

## 0.2.60

### Patch Changes

- Updated dependencies [68fc3fb]
  - @cloudoperators/juno-ui-components@9.9.0

## 0.2.59

### Patch Changes

- Updated dependencies [d066076]
  - @cloudoperators/juno-ui-components@9.8.0

## 0.2.58

### Patch Changes

- Updated dependencies [4c952c8]
- Updated dependencies [322b388]
- Updated dependencies [67e7695]
  - @cloudoperators/juno-ui-components@9.7.2

## 0.2.57

### Patch Changes

- Updated dependencies [d72bd2f]
  - @cloudoperators/juno-ui-components@9.7.1

## 0.2.56

### Patch Changes

- Updated dependencies [e103754]
- Updated dependencies [2c6a280]
  - @cloudoperators/juno-ui-components@9.7.0

## 0.2.55

### Patch Changes

- Updated dependencies [b36e805]
- Updated dependencies [b7ef8b8]
- Updated dependencies [a455f60]
- Updated dependencies [324f81a]
  - @cloudoperators/juno-ui-components@9.6.0

## 0.2.54

### Patch Changes

- 8e22aa1: Release packages that failed to publish due to invalid changeset flags

  These packages were version bumped in PR #2000 but failed to publish to npm due to invalid flags in the release script. This patch changeset ensures they will be properly published in the next release cycle with the corrected publish command.

- Updated dependencies [8e22aa1]
  - @cloudoperators/juno-ui-components@9.5.1

## 0.2.53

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

- 51999d2: chore(deps): upgrade vite-plugin-dts to 5.1.1
  - Upgraded vite-plugin-dts from 4.5.4 to 5.1.1 across all affected packages
  - Removed unused vite-plugin-svgr from the Heureka app (no SVG imports found)
  - This major vite-plugin-dts upgrade has no breaking changes affecting current usage
  - vite-plugin-dts v5 requires Vite 3+, which is satisfied by Vite 8.3.0

- Updated dependencies [b2b81a2]
- Updated dependencies [414e9f1]
- Updated dependencies [dd1c36c]
- Updated dependencies [fbdc3b9]
- Updated dependencies [703c792]
- Updated dependencies [824aa2b]
- Updated dependencies [51999d2]
  - @cloudoperators/juno-ui-components@9.5.0

## 0.2.52

### Patch Changes

- Updated dependencies [8869803]
  - @cloudoperators/juno-ui-components@9.4.2

## 0.2.51

### Patch Changes

- Updated dependencies [1f68296]
- Updated dependencies [fe3f4e2]
  - @cloudoperators/juno-ui-components@9.4.1

## 0.2.50

### Patch Changes

- Updated dependencies [fbdd98e]
- Updated dependencies [c295413]
- Updated dependencies [11f6bc0]
  - @cloudoperators/juno-ui-components@9.4.0

## 0.2.49

### Patch Changes

- Updated dependencies [48dd344]
- Updated dependencies [004c31a]
- Updated dependencies [93b60e6]
- Updated dependencies [0a81007]
  - @cloudoperators/juno-ui-components@9.3.0

## 0.2.48

### Patch Changes

- Updated dependencies [9e069b7]
- Updated dependencies [0e59fc8]
- Updated dependencies [1830872]
- Updated dependencies [b736c03]
- Updated dependencies [cf79a1f]
- Updated dependencies [3a9760d]
  - @cloudoperators/juno-ui-components@9.2.0

## 0.2.47

### Patch Changes

- Updated dependencies [9033fcd]
- Updated dependencies [aab4de3]
- Updated dependencies [21013be]
  - @cloudoperators/juno-ui-components@9.1.0

## 0.2.46

### Patch Changes

- Updated dependencies [72b2ba6]
- Updated dependencies [f5ee711]
  - @cloudoperators/juno-ui-components@9.0.1

## 0.2.45

### Patch Changes

- Updated dependencies [96ecfe1]
  - @cloudoperators/juno-ui-components@9.0.0

## 0.2.44

### Patch Changes

- Updated dependencies [ba2d9ae]
- Updated dependencies [2a5c77e]
- Updated dependencies [b6f1f3b]
- Updated dependencies [2bc74cc]
- Updated dependencies [2bc74cc]
- Updated dependencies [84a6051]
- Updated dependencies [92319d7]
  - @cloudoperators/juno-ui-components@8.1.0

## 0.2.43

### Patch Changes

- Updated dependencies [1a99afb]
- Updated dependencies [0e1f1d6]
- Updated dependencies [d09aeff]
  - @cloudoperators/juno-ui-components@8.0.0

## 0.2.42

### Patch Changes

- Updated dependencies [f401418]
  - @cloudoperators/juno-ui-components@7.0.0

## 0.2.41

### Patch Changes

- 0e11c6e: Updated jsdom from 26.1.0 to 29.1.1 and updated Node.js engine requirement to >=20.19.0 to match jsdom's requirements.
- Updated dependencies [0e11c6e]
- Updated dependencies [374c671]
- Updated dependencies [44f2140]
- Updated dependencies [c29127f]
  - @cloudoperators/juno-ui-components@6.5.0

## 0.2.40

### Patch Changes

- Updated dependencies [6ce5352]
- Updated dependencies [ed9353f]
- Updated dependencies [f1e2c7b]
- Updated dependencies [9eaed28]
- Updated dependencies [07a0bf8]
  - @cloudoperators/juno-ui-components@6.4.0

## 0.2.39

### Patch Changes

- f0e8ddc: Upgraded Vite from 7.x to 8.0.10 and TypeScript from 5.x to 6.0.2 across all packages and apps.
- Updated dependencies [031af0b]
- Updated dependencies [f0e8ddc]
- Updated dependencies [377981a]
  - @cloudoperators/juno-ui-components@6.3.1

## 0.2.38

### Patch Changes

- Updated dependencies [9ea760e]
  - @cloudoperators/juno-ui-components@6.3.0

## 0.2.37

### Patch Changes

- 9bf3fcb: Test upload message provider with trusted publishing

## 0.2.36

### Patch Changes

- 98a250f: Updates message provider using npm trusted publishing

## 0.2.35

### Patch Changes

- c4a3574: Moved to trusted publishing

## 0.2.34

### Patch Changes

- f69e63e: fix: address CVE-2026-39363 vulnerability in vite
- Updated dependencies [078d641]
- Updated dependencies [b4bc2c2]
- Updated dependencies [f69e63e]
  - @cloudoperators/juno-ui-components@6.2.1

## 0.2.33

### Patch Changes

- c8a6676: Removes unused variables, imports, functions, and classes identified by static code analysis to improve code quality and maintainability.
- Updated dependencies [b7becbc]
- Updated dependencies [51dfc1c]
- Updated dependencies [dac772c]
  - @cloudoperators/juno-ui-components@6.2.0

## 0.2.32

### Patch Changes

- Updated dependencies [11eabd6]
  - @cloudoperators/juno-ui-components@6.1.3

## 0.2.31

### Patch Changes

- Updated dependencies [68ba389]
  - @cloudoperators/juno-ui-components@6.1.2

## 0.2.30

### Patch Changes

- Updated dependencies [aff8f05]
- Updated dependencies [6b26feb]
  - @cloudoperators/juno-ui-components@6.1.1

## 0.2.29

### Patch Changes

- Updated dependencies [6246658]
- Updated dependencies [6a3c001]
- Updated dependencies [ce5ee1f]
- Updated dependencies [787458b]
  - @cloudoperators/juno-ui-components@6.1.0

## 0.2.28

### Patch Changes

- Updated dependencies [b886342]
- Updated dependencies [ccedd57]
- Updated dependencies [129754c]
  - @cloudoperators/juno-ui-components@6.0.0

## 0.2.27

### Patch Changes

- Updated dependencies [8dbe8e1]
  - @cloudoperators/juno-ui-components@5.12.0

## 0.2.26

### Patch Changes

- Updated dependencies [d73d9a2]
  - @cloudoperators/juno-ui-components@5.11.0

## 0.2.25

### Patch Changes

- Updated dependencies [fbbe5ad]
  - @cloudoperators/juno-ui-components@5.10.0

## 0.2.24

### Patch Changes

- Updated dependencies [3c0478b]
  - @cloudoperators/juno-ui-components@5.9.1

## 0.2.23

### Patch Changes

- Updated dependencies [8ea0089]
  - @cloudoperators/juno-ui-components@5.9.0

## 0.2.22

### Patch Changes

- Updated dependencies [25a91ac]
  - @cloudoperators/juno-ui-components@5.8.2

## 0.2.21

### Patch Changes

- Updated dependencies [86e6188]
  - @cloudoperators/juno-ui-components@5.8.1

## 0.2.20

### Patch Changes

- Updated dependencies [2125722]
- Updated dependencies [42ad17d]
  - @cloudoperators/juno-ui-components@5.8.0

## 0.2.19

### Patch Changes

- Updated dependencies [f82caaa]
  - @cloudoperators/juno-ui-components@5.7.1

## 0.2.18

### Patch Changes

- Updated dependencies [0cf6a97]
- Updated dependencies [d3f9442]
  - @cloudoperators/juno-ui-components@5.7.0

## 0.2.17

### Patch Changes

- Updated dependencies [900b0be]
  - @cloudoperators/juno-ui-components@5.6.0

## 0.2.16

### Patch Changes

- Updated dependencies [ee9a9ce]
- Updated dependencies [fe485e4]
- Updated dependencies [1ff669a]
  - @cloudoperators/juno-ui-components@5.5.0

## 0.2.15

### Patch Changes

- Updated dependencies [55014f5]
  - @cloudoperators/juno-ui-components@5.4.0

## 0.2.14

### Patch Changes

- Updated dependencies [1020d89]
  - @cloudoperators/juno-ui-components@5.3.0

## 0.2.13

### Patch Changes

- Updated dependencies [b7fe310]
  - @cloudoperators/juno-ui-components@5.2.0

## 0.2.12

### Patch Changes

- Updated dependencies [92a17f7]
  - @cloudoperators/juno-ui-components@5.1.1

## 0.2.11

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
  - @cloudoperators/juno-ui-components@5.1.0

## 0.2.10

### Patch Changes

- 2da3003: - Update typescript version to the latest v.5.8.3
  - Update typescript definitions for node
- Updated dependencies [1d30fb5]
- Updated dependencies [8d344a6]
  - @cloudoperators/juno-ui-components@5.0.1

## 0.2.9

### Patch Changes

- Updated dependencies [01245c8]
- Updated dependencies [4dedb33]
  - @cloudoperators/juno-ui-components@5.0.0

## 0.2.8

### Patch Changes

- Updated dependencies [5488568]
- Updated dependencies [6ef7f8d]
  - @cloudoperators/juno-ui-components@4.0.1

## 0.2.7

### Patch Changes

- 7317372: Re-enables support for adding messages with ReactNodes. Restores return value from addMessage. Fixes previously skipped test.

## 0.2.6

### Patch Changes

- 483d9ee: Update react version to 19.1.0
- Updated dependencies [483d9ee]
  - @cloudoperators/juno-ui-components@4.0.0

## 0.2.5

### Patch Changes

- 43d6aa0: Update vite to the latest version (v 6.3.5) to resolve dependency vulnarebilities
- Updated dependencies [cdae407]
- Updated dependencies [7230774]
- Updated dependencies [a9e8592]
- Updated dependencies [43d6aa0]
  - @cloudoperators/juno-ui-components@3.1.1

## 0.2.4

### Patch Changes

- e5cf6b6: React 19 Upgrade. Phase 1 - Upgrade to React 18.3
- cdba61c: Upgrade to vite 6.2
- Updated dependencies [e5cf6b6]
- Updated dependencies [02cb67a]
- Updated dependencies [cdba61c]
  - @cloudoperators/juno-ui-components@3.0.0

## 0.2.3

### Patch Changes

- cde9cb5: Update vite version to 6.0
- Updated dependencies [2277a23]
- Updated dependencies [cde9cb5]
  - @cloudoperators/juno-ui-components@2.39.0

## 0.2.2

### Patch Changes

- 150b32d: adjust node and npm deps that the version is open to the top
- Updated dependencies [150b32d]
  - @cloudoperators/juno-ui-components@2.38.1

## 0.2.1

### Patch Changes

- 065652a: Output types to the correct directory

## 0.2.0

### Minor Changes

- 9eecdc5: Converted codebase to TypeScript: Migrated the project to TypeScript to improve type safety, code maintainability, and developer experience.

### Patch Changes

- Updated dependencies [a77c643]
  - @cloudoperators/juno-ui-components@2.22.1

## 0.1.19

### Patch Changes

- 8c06648: Unify Typescript and Eslint config in one package
- Updated dependencies [e279c73]
- Updated dependencies [1abf467]
- Updated dependencies [8c06648]
  - @cloudoperators/juno-ui-components@2.17.2

## 0.1.18

### Patch Changes

- 3ca3d35: Update instructions in readme files
- Updated dependencies [55f53e3]
- Updated dependencies [3ca3d35]
- Updated dependencies [ed9b963]
  - @cloudoperators/juno-ui-components@2.16.0

## 0.1.17

### Patch Changes

- 5102bf8: Update instructions in readme files
- Updated dependencies [5102bf8]
  - @cloudoperators/juno-ui-components@2.15.4

## 0.1.16

### Patch Changes

- Fix files config in package.json
- Updated dependencies
  - @cloudoperators/juno-ui-components@2.15.3

## 0.1.15

### Patch Changes

- Update Version
- Updated dependencies
  - @cloudoperators/juno-ui-components@2.15.2

## 0.1.14

### Patch Changes

- 79aedc3: Update patch version of all packages
- Add files to be contained in the release to files in package.json
- Updated dependencies [79aedc3]
- Updated dependencies
  - @cloudoperators/juno-ui-components@2.15.1
