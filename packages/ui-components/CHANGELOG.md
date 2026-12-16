# @cloudoperators/juno-ui-components

## 9.13.1

### Patch Changes

- 37d3354: feat(ui): add `termWidth` prop to `DescriptionList` / `DL`

  `termWidth` sets the width of the term column and accepts any valid CSS grid
  track width — a percentage (`"33%"`), a length (`"200px"`, `"12rem"`), or
  `"auto"` to size the term column to its content. The definition column takes
  the remaining space. The default is `"25%"`, which reproduces the component's
  previous fixed 1:3 layout, so existing usage is unchanged. Resolves #1967.

## 9.13.0

### Minor Changes

- 3e27c76: Add `FunctionalGroup` and `InputRow` layout components. `FunctionalGroup` (tight `gap-0.5`) groups elements that form one control, such as a sort select with its direction button. `InputRow` (`gap-2`) arranges independent, loosely related controls side by side and can hold `FunctionalGroup`s, `InputGroup`s and buttons. The DataGrid header and NotificationManager stories now use these components instead of bare `Stack` wrappers to express arrangement intent.

### Patch Changes

- 3e27c76: docs(ui): scope InputRow/FunctionalGroup in the DataGrid skills

  The shipped DataGrid agent skills now use `InputRow` and `FunctionalGroup` in the Zone 1 header actions and nowhere else (new invariant `INV-22`). Zone 1 is one `InputRow` with a `FunctionalGroup` for the sort control and, when both are present, one for the overflow menu plus primary action. Filter and search, the filter pill row and all Zone 3 groups stay plain `Stack`s. `datagrid-validate` reports any `InputRow` or `FunctionalGroup` outside Zone 1 as an error. No component API or behaviour change.

## 9.12.0

### Minor Changes

- cdc657b: add the `ux-docs` Intent skill — a documentation-index skill that publishes the monorepo `docs/ux` UX/UI guidelines as skill reference material, copied into `references/ux` at publish time via `prepack`/`postpack`, so consuming agents can build Juno-consistent UIs

## 9.11.0

### Minor Changes

- ca8b6a9: add the `messages-and-notifications` Intent skill set (`spec` + `build` + `validate`) covering the `Message` and `Toast`/`NotificationManager` feedback mechanisms and the decision tree between them, and formalize the boundary with the `status` skill set
- 8af109e: add the `semantic-variants` Intent skill set — the first horizontal topic skill, a `spec` + `review` pair (no `build`) covering the semantic `variant` (`info`/`success`/`warning`/`error`/`danger`) across `Message`, `Toast`, `Badge`, `Box`, and `Tooltip`, with a cross-cutting review sweep that scopes out `variant` props from other vocabularies (action emphasis, appearance) and data-state values

### Patch Changes

- c4f9f59: fix(ui): fix TooltipTrigger className bug and misc fixes to Tooltip family components
- 6b269c1: feat(ui): add 'info' variant to Spinner, keep 'primary' as backwards-compatible alias

## 9.10.1

### Patch Changes

- 858e274: chore: trigger CI to identify and fix workflow issues

## 9.10.0

### Minor Changes

- c8bbbd8: feat(ui): add secretTextFooter prop to SecretText

## 9.9.2

### Patch Changes

- b808e6b: feat(ui): add status component skills (#2154)

  Adds a three-skill set for the `Status` component under `skills/status/`:
  `status-spec` (prop API, copy tables, placement rules, invariants),
  `status-build` (generate correct Status usage from a described state),
  and `status-validate` (check existing Status usage against the spec).

## 9.9.1

### Patch Changes

- f109123: refactor(ui): nest datagrid skills under one component directory

  The DataGrid agent skills shipped with the package move into one nested directory per component. `skills/datagrid/` now holds `datagrid-spec/` (which owns the shared DataGridSpec and its `references/`), `datagrid-build/`, and `datagrid-validate/`. The hub skill `datagrid` is renamed to `datagrid-spec`; the two task skills require `datagrid-spec` and point at the spec via its new path. No component API or behaviour change — only the location of the shipped skill files.

## 9.9.0

### Minor Changes

- 68fc3fb: Document predefined filter tabs in the DataGrid skills (spec, build, validate): segmented-button tabs with a named `activeFilterTab` state, invariants for capability parity and no-pill scope behaviour, and deterministic render-if-specified. Also registers the DataGrid Header and Pattern stories as skill sources.

  Guidance-only — no runtime, prop, or type change, so upgrading doesn't affect any app's UI. But re-running the build/validate skills now produces different output: regenerated DataGrids change, and previously conforming ones may report new findings.

## 9.8.0

### Minor Changes

- d066076: feat(ui): implement `textContain` prop on `DescriptionTerm`/`DT` and `DescriptionDefinition`/`DD` components

## 9.7.2

### Patch Changes

- 4c952c8: feat(ui): add textContain prop to DataGridHeadCell, deprecate nowrap
- 322b388: feat(ui): add shared textContain module and DataGridCell prop for text wrapping and truncation
- 67e7695: feat(ui): make Status title and body props accept React nodes

## 9.7.1

### Patch Changes

- d72bd2f: Introduce TanStack Intent for this package and publish its first agent skills. The `datagrid`, `datagrid-build`, and `datagrid-validate` skill directories are included in the published `files`, with a `tanstack-intent` keyword so consumers can discover them.

  The DataGrid skills are an **alpha** release: they are early and still evolving, so treat their guidance as experimental and expect rough edges rather than fully validated behavior.

## 9.7.0

### Minor Changes

- 2c6a280: feat(ui): add TabBar `appearance="buttons"` and rename `appearance="main"` to `appearance="tabs"`
  - Add `appearance="buttons"` to `TabBar` for a pill-style segmented control, useful for pre-defined filters.
  - Rename `appearance="main"` to `appearance="tabs"`. `appearance="tabs"` is now the default.
  - `appearance="main"` keeps working as a deprecated alias and emits a deprecation warning. Switch to `appearance="tabs"`.
  - `appearance="content"` remains a distinct style variant with a shared bottom border (unchanged).

### Patch Changes

- e103754: fix(ui): keep label minimized on number input with incomplete value ("-", "+", "e", "E"; and ",", "." depending on locale)

## 9.6.0

### Minor Changes

- b36e805: feat(Badge): add interactive states. Pass `onClick` to render the badge as a `<button>`, or `href` to render it as an `<a>` element. Both support hover, focus, `:active`, and disabled states, and show a pointer cursor. Use `disabled` to disable the element. Disabled anchors have `href` removed, `aria-disabled="true"`, and `tabIndex="-1"` set automatically. Standard anchor attributes (`target`, `rel`, etc.) are typed and forwarded, and a `ref` can be forwarded to the underlying element.

  fix(Badge): guard icon rendering — `icon={true}` now validates the variant name before passing it to `<Icon>`, preventing a silent no-op on unknown variants. Remove a no-op `items-center` utility from the icon className.

- 324f81a: feat(ui): rename TabNavigation → TabBar, deprecate old Tabs components
  - `TabBar` and `TabBarItem` replace `TabNavigation` and `TabNavigationItem`. The old names are kept as deprecated aliases and will be removed in a future major release.
  - The `tabStyle` prop on `TabBar` is deprecated; use `appearance` instead.
  - `Tabs`, `TabList`, `Tab`, `TabPanel`, and `MainTabs` are deprecated and will be removed in a future major release. Use `react-tabs` directly instead.
  - Storybook: deprecated components moved to a new top-level `Deprecated` section.
  - Active navigation items now use `aria-current="true"` instead of `aria-selected="true"`.
    Any CSS selectors or tests targeting `[aria-selected="true"]` on active items must be updated.

### Patch Changes

- b7ef8b8: fix(ui): improve ComboBox search query state management
  - Clear search query after option selection to prevent stale search terms
  - Clear query and close dropdown when controlled value prop becomes empty
  - Add comprehensive tests for controlled and uncontrolled scenarios
  - Use ref instead of getElementById for blur to work in shadow DOM

  **Breaking change note:** When both `value=""` and `defaultValue` are provided, the ComboBox now shows empty instead of falling back to `defaultValue`. This is the correct behavior since `defaultValue` is documented as uncontrolled-mode only, but consumers relying on the previous fallback behavior should update their code to not pass `value=""` if they want `defaultValue` to apply.

- a455f60: fix(ui): populate tabStyle in TabBarContext value for backwards compatibility

## 9.5.1

### Patch Changes

- 8e22aa1: Release packages that failed to publish due to invalid changeset flags

  These packages were version bumped in PR #2000 but failed to publish to npm due to invalid flags in the release script. This patch changeset ensures they will be properly published in the next release cycle with the corrected publish command.

## 9.5.0

### Minor Changes

- 414e9f1: feat(ProgressBar): add ProgressBar component

  Adds a new `ProgressBar` component with two modes:
  - `determinate` — fills the track to a `value` between 0 and 100
  - `busy` — animated indeterminate indicator for when progress is unknown

  The component always fills its parent container. Accessibility: uses
  `role="progressbar"` with `aria-valuenow/min/max` in determinate mode.
  Respects `prefers-reduced-motion`.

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

- dd1c36c: fix(ui): add role="group" to InputGroup, fix CSS typo, improve tests
- fbdc3b9: fix SearchInput vertical icon alignment
- 703c792: chore(deps): remove all unused Babel configurations and dependencies

  **@cloudoperators/juno-ui-components:**
  - Removed `@babel/preset-env` and `@babel/preset-react` dependencies (no longer needed)
  - Removed `babel.config.json` - Vitest uses Vite's built-in esbuild transformer
  - Removed `.storybook/.babelrc` - Storybook 10.6.0 uses Vite's Oxc transformer via @vitejs/plugin-react 6.1.1
  - All builds, tests, and Storybook verified working without Babel

  **@cloudoperators/juno-url-state-provider:**
  - Removed unused Babel configuration (leftover from Jest → Vitest migration)
  - Vitest uses Vite's built-in esbuild transformer

  Both packages now rely entirely on Vite's modern transformers (esbuild and Oxc) instead of Babel.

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

## 9.4.2

### Patch Changes

- 8869803: feat(ui): improve `FormSection` titles

## 9.4.1

### Patch Changes

- 1f68296: chore(ui): use consistently title-cased defaults for default error titles in Status component
- fe3f4e2: feat(ui): add MUI „cached“ icon to `Icon` component

## 9.4.0

### Minor Changes

- fbdd98e: feat(ui): Streamline `DataGridCheckboxCell` and add `verticalAlignment` prop to `DataGridCell`.

  `DataGridCheckboxCell` is now removed completely. As it has been WIP for all the time and there isn't one documented use, we will release this as a minor instead of major, even though it is technically breaking.

  `DataGridCell` gets a `verticalAlignment` prop (`"center" | "top"`) that overrides the parent `DataGrid`'s `cellVerticalAlignment` for individual cells.

### Patch Changes

- c295413: feat(ui): add `aria-expanded` attribute to `SideNavigationItem` expand button
- 11f6bc0: Export the `Status` component.

## 9.3.0

### Minor Changes

- 48dd344: `CodeBlockFooter`: add `children`, `copy` props; replace inline "Copied!" span with a Tooltip on the Copy button

  **Breaking change in `CodeBlock`:** The `codeBlockFooter` prop previously accepted a full replacement element that replaced the entire footer. It now injects content _into_ the footer, to the left of the Copy button — the `CodeBlockFooter` wrapper is always rendered. Use `copy={false}` to hide the Copy button.

### Patch Changes

- 004c31a: chore(docs): add `schedule` alias for for `accessTime` Icon
- 93b60e6: Fix rules of hooks violation using ´useId`: Only Call Hooks at the Top Level (1589)
- 0a81007: feat(ui): remove `success` icon, return `check circle´ instead when `success` is called

## 9.2.0

### Minor Changes

- cf79a1f: Add `CodeBlockFooter` component and `codeBlockFooter` slot to `CodeBlock`
  - Extract the copy bar into a standalone `CodeBlockFooter` component (props: `onCopy`, `isCopied`, `className`, `...props` for arbitrary HTML attributes)
  - Add `codeBlockFooter?: ReactElement` prop to `CodeBlock`: when provided it replaces the default footer, consistent with the `modalFooter` pattern in `Modal`
  - The existing `copy` prop continues to control the default footer when `codeBlockFooter` is not passed (fully backward-compatible)
  - Export `CodeBlockFooter` from the package index
  - Introduce `--color-codeblock-footer-border` / `--border-color-theme-codeblock-footer` CSS variables for the footer border styling

### Patch Changes

- 9e069b7: feat(ui): add `Status` component
- 0e59fc8: feat(ui): update SignInForm authentication error message
- 1830872: feat(ui): remove non-breaking whitespace from `DT` component
- b736c03: feat(ui): update `SignInForm` default authentication error message
- 3a9760d: feat(ui): add semantic variants to `Box`

## 9.1.0

### Minor Changes

- 9033fcd: feat(Card): add hover and active states for interactive cards. When rendered as `<a>` or `<button>`, the Card now shows an elevated border on hover (`border-theme-card-hover`) with an enhanced shadow, and an accent border on active. Adds `--color-border-high` and `--color-card-border-hover` CSS variables.
- aab4de3: feat(SideNavigation): `SideNavigationGroup` and `SideNavigationItem` now accept an `onToggle(isOpen: boolean)` callback that fires whenever the user expands or collapses the section. The existing `open` prop is unchanged — it still controls the initial open state and re-syncs when the parent updates it — so callers can opt into observing toggles without changing any existing code. For `SideNavigationGroup` the entire row triggers the toggle; for `SideNavigationItem` the chevron triggers the toggle while the label keeps its existing navigation behavior.

### Patch Changes

- 21013be: fix(SideNavigationItem): add vertical spacing between items to prevent visual overlap, align expand button, and replace arbitrary Tailwind value with standard scale equivalent

## 9.0.1

### Patch Changes

- 72b2ba6: fix(ui): collapse Icon line-box so icons align reliably inside flex containers, with follow-up fixes in PopupMenu, ComboBox, and Select
- f5ee711: fix(ui): emit valid HTML in SideNavigation by rendering items/groups as `<li>` and wrapping nested children in `<ul>`. `SideNavigationGroup` is now first-level only and no longer participates in `LevelContext`.

## 9.0.0

### Major Changes

- 96ecfe1: Updated `BreadcrumbItem` with BREAKING CHANGES
  - Removed Default href="#": This eliminated default navigation behavior, changing <a> to <span> without explicit href.
  - Structural Updates: Modified DOM structure by eliminating unnecessary <span> wrappers.
  - Rendering Logic Enhanced: Introduced <button> for onClick without href. Ensured <span> usage for neither href nor onClick.
  - Accessibility Improvements: Added aria-current="page" for active and aria-disabled for disabled items.
  - Expanded onClick Type: Now supports both <a> and <button> elements for broader interaction handling.

## 8.1.0

### Minor Changes

- 92319d7: Add base typography styles for `h1`–`h6` aligned with the Juno design system scale.

  Headings rendered inside Juno apps (and inside `FormattedText`) now use a consistent IBM Plex Sans Bold scale: `h1` 1.69rem, `h2` 1.56rem, `h3` 1.44rem, `h4` 1.28rem, `h5` 1.125rem, `h6` 1rem.

  Matching `.juno-h1`–`.juno-h6` utility classes apply the same scale to non-heading elements (e.g. an element with `role="heading"`).

  **Visual change**: `ContentHeading` now uses the h1 scale (1.69rem) instead of `text-lg` (1.125rem). If you relied on the previous size, override with your own classes.

  **Accessibility fixes**: several components previously used `<h1>` for UI labels regardless of context. They now use semantically appropriate elements so screen reader heading navigation reflects real document structure:
  - `Modal` title: `<h4>` (string title) or `<div role="heading" aria-level={4}>` (ReactNode title); modal header uses `min-height` instead of fixed height, aligns items to the top so long titles wrap without clipping, and the close button stretches to full header height for a larger click target
  - `Form` title: `<h3>`
  - `FormSection` title: `<h4>`
  - `SignInForm` title: `<h2>`
  - `Message` title: `<strong>` (no longer a heading)
  - `IntroBox` title: `<p>` (no longer a heading)
  - `PopupMenuSectionHeading` label: plain text inside `<header>` (no longer a heading)

### Patch Changes

- ba2d9ae: fix(ui): fix and improve Checkbox and Radio layout, markup, and props routing
- 2a5c77e: Add `border-theme-default` and `shadow-theme-default` to floating menu and overlay components to ensure they are always visually distinct from the page background. This affects the following components: Select, ComboBox, PopupMenu, Tooltip, Toast, DateTimePicker
- b6f1f3b: fix(ui): fix focus styles for PopupMenu: remove browser default focus outline on the menu panel container (MenuItems), handle focus styles on the item level via Headless UI's `data-active` attribute
- 2bc74cc: Revert DataGridCell font size back to the default (1rem). The reduced font size (0.875rem) introduced in #1710 was made the default without sufficient consideration; a smaller, opt-in size may be reintroduced as a configurable option in the future.
- 2bc74cc: SideNavigation polish:
  - Long labels in `SideNavigationItem` and `SideNavigationGroup` now clamp to two lines and break mid-word, instead of overflowing the sidenav. String labels are exposed as a native `title` tooltip so users can read the full text on hover.
  - Wrapped labels are left-aligned, and the expand/collapse chevron and optional icon stay aligned with the first line.
  - `SideNavigationItem` and its expand chevron now show a hover background. The chevron's hover background is suppressed when the item is disabled.
  - The whole `SideNavigationGroup` row is clickable to expand/collapse, and its children are indented to match nested `SideNavigationItem` children.
  - Nested `SideNavigationGroup`s (a group inside another group, or inside a `SideNavigationItem`) now indent correctly.

- 84a6051: fix(ui): fix focus styles for Select and ComboBox

## 8.0.0

### Major Changes

- d09aeff: Add NotificationManager (based on the Sonner library and using Toast as a base) and make Toast a purely presentational component. The `autoDismiss` and `autoDismissTimeout` props have been removed from Toast — use NotificationManager with the `toast()` API for notification lifecycle management instead.

### Patch Changes

- 1a99afb: AppShell layout fixes:
  - Fix SideNavigation being squashed by oversized content in ContentContainer. SideNavigation now keeps its 16rem width and ContentContainer's wide children overflow inside the container instead of expanding the page row.
  - Remove the top margin from `MainContainerInner` in non-embedded mode. The `HeaderContainer` is sticky (in flow), so the extra margin was over-compensating; content now sits directly below the header. Apps relying on the previous spacing may see a small upward shift.
  - Increase `SideNavigation` vertical padding from `1rem` to `1.25rem` so it matches the horizontal padding.

- 0e1f1d6: Fix `PageHeader` logo size constraints not applying to nested logo elements. The logo container now uses the universal-descendant variant so a wrapped logo (e.g. an `<a>` containing an `<svg>`) is sized correctly within the fixed-height header.

## 7.0.0

### Major Changes

- f401418: Fix issues in `SideNavigation`,`SideNavigationItem` and `SideNavigationGroup`:
  - Removed `disabled` prop from SideNavigation (BREAKING CHANGE)
  - Removed `activeItem` and `onActiveItemChange` prop from SideNavigation (BREAKING CHANGE)
  - Removed `disabled` prop from SidenavigationGroup (BREAKING CHANGE)
  - Fixed multiple issues in all components

## 6.5.0

### Minor Changes

- c29127f: feat(ui): add `DataGrid` header stories
  feat(docs): filter out `js:`-prefix from classNames in storyabook code examples (everywhere, this is a global storybook setting now for ui-components)
  BREAKING CHANGE: remove `alignRight` prop (the component now relies purely on composition)

### Patch Changes

- 0e11c6e: Updated jsdom from 26.1.0 to 29.1.1 and updated Node.js engine requirement to >=20.19.0 to match jsdom's requirements.
- 374c671: Upgrade focus-trap-react to 12.0.2 and node-sass-glob-importer to 5.3.3
- 44f2140: Add `href`, `onClick` and `disabled` props to Card

## 6.4.0

### Minor Changes

- f1e2c7b: Add extra-small (`xs`) size to Button component. Spinner margin adjustment will be addressed in a separate PR.

### Patch Changes

- 6ce5352: Fix dropdown icon right-gap in ComboBox and Select components to match Figma design specs.
  Fix input text overlapping toggle button and valid/invalid icons by adding dynamic right padding.
- ed9353f: Update tanstack dependencies to latest version
- 9eaed28: Remove hardcoded `jn:mr-3` margin from Spinner component. The margin was applied globally, causing layout issues when Spinner is used inside components like Button that manage their own spacing. Callers that relied on the built-in margin have been updated to add the margin explicitly.
- 07a0bf8: fix: address CVE-2026-44728 vulnerability in @babel/plugin-transform-modules-systemjs

## 6.3.1

### Patch Changes

- 031af0b: feat(ui): update Modal docs, stories
- f0e8ddc: Upgraded Vite from 7.x to 8.0.10 and TypeScript from 5.x to 6.0.2 across all packages and apps.
- 377981a: feat(ui): add confirmButtonVariant prop to ModalFooter, Modal, default to primary-danger

## 6.3.0

### Minor Changes

- 9ea760e: feat(ui): add Divider component

## 6.2.1

### Patch Changes

- 078d641: upgrades background colors and spacing in message component
- b4bc2c2: Fix high vulnerabilities related to transitive dependencies `picomatch` by upgrading root project dependencies and where not possible, locking `picomatch` at versions without vulnerabilities.
- f69e63e: fix: address CVE-2026-39363 vulnerability in vite

## 6.2.0

### Minor Changes

- 51dfc1c: Add `DescriptionList`, `DescriptionTerm` and `DescriptionDefinition` components and export them as `DL`, `DT`, `DD` shorthand.
- dac772c: - Added `alignRight` prop to `DataGridToolbar` for flexible alignment control, allowing users to customize layout.
  - Removed `search` prop, which is a BREAKING CHANGE. All elements should be passed as `children`.

### Patch Changes

- b7becbc: Resolves all CodeQL static analysis warnings to improve code quality, reliability, and maintainability. These fixes address potential bugs, redundant code, and anti-patterns detected by automated code scanning.

## 6.1.3

### Patch Changes

- 11eabd6: Added customizable type property for the button component.

## 6.1.2

### Patch Changes

- 68ba389: feat(ui): switch Modal default button sequence

## 6.1.1

### Patch Changes

- aff8f05: Improve component descriptions and prop documentation in the editor for better developer experience
- 6b26feb: fix(ui): Badge - inline-flex is now always applied by default. Previously this was only done in case of using Badge with icon. This change leads to consistent rendering with and without icon.

## 6.1.0

### Minor Changes

- ce5ee1f: added SignInForm component

### Patch Changes

- 6246658: Decouple components public interfaces from the third party library types.
- 6a3c001: fix(ui): fix DateTimePicker time input colors
- 787458b: fix wrap=false statement in Stack component

## 6.0.0

### Major Changes

- b886342: Feature: Enhanced `PageFooter` Component for Flexible Theming and Accessibility
  - Removed hardcoded cloud illustration, allowing CSS-based branding customization.
  - Added a `copyright` prop for optional right-side rendering.
  - Updated `children` rendering to support single/multiple items with defined spacing.
  - Integrated ARIA roles and attributes (role="group", aria-labelledby) for better semantic clarity.
  - Implemented design tokens, accommodating `light` and `dark` modes.
  - Added `PageFooter` to Example App.

### Patch Changes

- ccedd57: Improve `DataGrid` and `DataGridRow` documentation by adding more information about interactive styling.
- 129754c: Bind the border color of `Card` to the global `--color-border-default` variable.

## 5.12.0

### Minor Changes

- 8dbe8e1: Added Icon for language

## 5.11.0

### Minor Changes

- d73d9a2: - Added @deprecated jsdoc label to `PageHeader`, `SortButton` and `StyleProvider` components.
  - Changed `applicationName` type in `PageHeader` from `string` to `string | ReactElement`.
  - Replaced deprecated `heading` with `applicationName` in all apps.

## 5.10.0

### Minor Changes

- fbbe5ad: - Added `SideNavigation` to Example App and fixed layout in `AppShell`.
  - Aligned `MainContainerInner` constraints with the current `SideNavigation` size.
  - Fixed padding of `SideNavigation` and alignment of each `SideNavigationItem`.

## 5.9.1

### Patch Changes

- 3c0478b: Improved `PageHeader` theming by using theme token classes instead of forcing dark theme and made minor API documentation changes.

## 5.9.0

### Minor Changes

- 8ea0089: Allow disabling of close button with `disableCloseButton` in `Modal`.

## 5.8.2

### Patch Changes

- 25a91ac: Change `title` and `heading` type to `ReactNode` and fix alignement for `Modal`.

## 5.8.1

### Patch Changes

- 86e6188: Import side-navigation-item.css into global.css to fix styling in apps and add style definitions to theme.css.

## 5.8.0

### Minor Changes

- 2125722: In `SortButton`:
  - Aligned `order` and `onChange` input types
  - Introduced `onOrderChange`, keeping `onChange` as deprecated prop for backward compatibility until next release.
  - Allowed `options` override and exported missing types for recent components (`ToggleButtonProps`, `SortButtonProps`, `SideNavigationListProps`, `SideNavigationGroupProps`).

### Patch Changes

- 42ad17d: Fixes a type issue with the Combobox onChange handler introduced after upgrading @headlessui/react.

## 5.7.1

### Patch Changes

- f82caaa: Harmonized conflicting versions of dependencies.

## 5.7.0

### Minor Changes

- 0cf6a97: Redesign SideNavigation and SideNavigationItem, adding SideNavigationList and SideNavigationGroup.
- d3f9442: Add hover functionality in DataGridRow Juno UI Component and implement the solution in Example App.
  [Issue #1015](https://github.com/cloudoperators/juno/issues/1015)

## 5.6.0

### Minor Changes

- 900b0be: Added `ToggleButton` and `SortButton` components.

## 5.5.0

### Minor Changes

- fe485e4: Update severity icon design and add icons for very high and unknown severity.
- 1ff669a: Added sort icons to Icon component.

### Patch Changes

- ee9a9ce: Clean up unused dependencies in @cloudoperators/juno-ui-components package

## 5.4.0

### Minor Changes

- 55014f5: Updated `PageHeader` component's styling, API, theming support and documentation
  - Added `applicationName`, deprecated `heading`.
  - Added `href`, used if `onClick` not supplied.

## 5.3.0

### Minor Changes

- 1020d89: Add `xl` and `2xl` sizes to `Modal`.

## 5.2.0

### Minor Changes

- b7fe310: Added a basic `Card` component.

## 5.1.1

### Patch Changes

- 92a17f7: - Remove all `jn:` prefixes (intended for internal use only) from external documentation.
  - Remove `PortalProvider` from `Modal` external code snippets.
  - Remove `undefined` classname from `GridColumn`.

  [Issue #1016](https://github.com/cloudoperators/juno/issues/1016)

## 5.1.0

### Minor Changes

- 9453d27: Allow Buttons to be Disabled in Modal and ModalFooter Juno UI Components.
  [Issue #1010](https://github.com/cloudoperators/juno/issues/1010)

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

- ca74897: Update core UI dependencies (Storybook, Floating UI, Focus Trap React, Headless UI)

## 5.0.1

### Patch Changes

- 1d30fb5: Fix jsdom css parsing error (update jsdom dependencies)
- 8d344a6: Fix the rest of unit test errors

## 5.0.0

### Major Changes

- 4dedb33: # Migration Guide: Tailwind CSS 4 Update

  ## 🚀 Major Changes

  This release includes a **BREAKING CHANGE** migration to Tailwind CSS 4. Please follow this guide carefully to update your application.

  ## 📋 Required Changes

  ### 1. Remove JN Prefixes

  **Remove all `jn-` and `jn:` prefixes** from your class names throughout your application.

  ```diff
  - <div className="jn-bg-blue-500 jn:hover:bg-blue-600">
  + <div className="bg-blue-500 hover:bg-blue-600">

  - <div className="jn-flex jn-items-center jn:md:flex-col">
  + <div className="flex items-center md:flex-col">
  ```

  ### 2. Update Tailwind Configuration

  **Remove `tailwind.config.js`** entirely and replace it with a simple CSS import approach.

  #### Before

  ```javascript
  // tailwind.config.js - DELETE THIS FILE
  module.exports = {
    // ... your config
  }
  ```

  #### After

  Create or update your main `styles.css` file:

  ```css
  /* styles.css */
  @import "tailwindcss";
  @import "@cloudoperators/juno-ui-components/theme.css";
  ```

  ### 3. Convert SCSS to CSS

  **Rename and convert all `.scss` files to `.css`** files:

  ```diff
  - styles.scss
  + styles.css

  - components.scss
  + components.css
  ```

  Update your import statements:

  ```diff
  - import './styles.scss'
  + import './styles.css'
  ```

  ### 4. Remove PostCSS Dependencies

  **Remove the following packages** from your `package.json`:

  ```bash
  npm uninstall autoprefixer postcss
  ```

  ```diff
  {
    "devDependencies": {
  -   "autoprefixer": "^10.x.x",
  -   "postcss": "^8.x.x"
    }
  }
  ```

  ### 5. Update Vite Configuration

  **Install the new Tailwind Vite plugin:**

  ```bash
  npm install -D @tailwindcss/vite@^4.1.7
  ```

  **Update your `vite.config.js`:**

  ```javascript
  import { defineConfig } from "vite"
  import tailwindcss from "@tailwindcss/vite"

  export default defineConfig({
    plugins: [
      tailwindcss(),
      // ... your other plugins
    ],
  })
  ```

  **Remove PostCSS configuration** if you have a `postcss.config.js`:

  ```diff
  - // postcss.config.js - DELETE THIS FILE
  - module.exports = {
  -   plugins: {
  -     tailwindcss: {},
  -     autoprefixer: {},
  -   },
  - }
  ```

  ## 🔄 Migration Checklist
  - [ ] Remove all `jn-` and `jn:` prefixes from class names
  - [ ] Delete `tailwind.config.js`
  - [ ] Create/update `styles.css` with required imports
  - [ ] Convert all `.scss` files to `.css`
  - [ ] Update import statements for renamed CSS files
  - [ ] Uninstall `autoprefixer` and `postcss` packages
  - [ ] Install `@tailwindcss/vite@^4.1.7`
  - [ ] Update `vite.config.js` with new plugin
  - [ ] Delete `postcss.config.js` (if exists)
  - [ ] Test your application thoroughly

  ## ⚠️ Important Notes
  - **This is a breaking change** - test thoroughly after migration
  - **Update incrementally** - migrate one component/file at a time if needed
  - **Check for any custom CSS** that might depend on the old configuration

  ## 🆘 Troubleshooting

  If you encounter issues:
  1. Ensure all `jn-` prefixes are removed
  2. Verify your `styles.css` has the correct imports
  3. Check that the Vite plugin is properly configured
  4. Clear your build cache: `rm -rf node_modules/.vite`

  ## 📚 Additional Resources
  - [Tailwind CSS 4 Documentation](https://tailwindcss.com/docs)
  - [Tailwind CSS 4 Migration Guide](https://tailwindcss.com/docs/upgrade-guide)

  ***

  For questions or issues with this migration, please refer to the project documentation or open an issue.

### Patch Changes

- 01245c8: Fix unit tests output

## 4.0.1

### Patch Changes

- 5488568: - Upgraded `@storybook/react` and related Storybook packages to version 9.x.x
  - Updated configuration files to align with v9 requirements
  - Resolved any breaking changes and deprecated API usage
  - Updated story files for v9 compatibility
  - Refreshed `.storybook/main.js` and `.storybook/preview.js` configurations
  - Removed overrides of Storybook dependencies in `package.json` or workspace configuration
  - Updated typescript to the latest version
  - Replaced CSF v2 stories with CSF v3
- 6ef7f8d: Fix Code, Message, FormattedText and IntroBox storybook formatting, default values and links.

## 4.0.0

### Major Changes

- 483d9ee: ### ⚠️ BREAKING CHANGE

  This release upgrades the package to use **React 19.1**, introducing breaking changes for projects using older versions of React.

  If you're using React 18 or below, please continue using the `3.x` versions of this package.

  ### 🔧 Changes
  - Upgraded peer dependencies to:
    - `react@^19.1.0`
    - `react-dom@^19.1.0`
    - `@types/react@^19.0.0`
    - `@types/react-dom@^19.0.0`
  - Ensured all components are compatible with React 19 concurrent features
  - Dropped support for React 18 and earlier

  > ✅ Recommended version for React 19+ users: `4.x`
  > 🛠️ Legacy support for React 18 and below: `3.x`

## 3.1.1

### Patch Changes

- cdae407: - update @floating-ui/react to the latest version 0.27.8
  - update @testing-library/\* packages to the latest versions
  - fix unit tests
  - ensure tooltip content is not displayed when disabled
- 7230774: - update storybook dependencies to the latest version
  - remove @storybook/addon-webpack5-compiler-babel
  - run code-modes to convert remaining csf2 to csf3
  - fix storybook implicit action args error
- a9e8592: PopupMenu: add missing component exports
- 43d6aa0: Update vite to the latest version (v 6.3.5) to resolve dependency vulnarebilities

## 3.1.0

### Minor Changes

- 403b5cd: - Remove headlessui float and update headlessui to 2.1.10
  - Fix unit tests

### Patch Changes

- 67f53cb: fix(ui): fix DateTimePicker light mode colors

## 3.0.1

### Patch Changes

- 9ff1784: Update react-tabs to the latest react 19 compatible version (6.1.0)
- 4e8a5ef: Remove @mdx-js/react from the codebase
- f48439c: Remove react-jss package from the codebase

## 3.0.0

### Major Changes

- 02cb67a: ---
  title: 'UI Component Library v3.0.0'
  description: 'Changelog for the major 3.0.0 release with TypeScript, React 18.3 support, and Vite optimization'
  date: '2025-04-08'

  ***

  # Changelog v3.0.0

  This is a major release with breaking changes. Please review the migration guide before upgrading.

  ## Major Release Highlights
  - **Full TypeScript Migration** - The entire library has been rewritten in TypeScript, providing improved type safety and developer experience
  - **React 18.3.1 Support** - Updated to fully leverage the latest React features and improvements
  - **Vite-powered Build Pipeline** - Significant performance improvements in build times and bundle size optimization
  - **Storybook Upgrade** - Enhanced documentation and component showcasing

  ## New Features
  - Complete TypeScript integration with comprehensive type definitions
  - Modern build system using Vite for faster development and optimized production builds
  - Updated Storybook with improved documentation, search, and component navigation
  - New component theming system with better customization options
  - Extended accessibility compliance across all components

  ## Breaking Changes
  - Removed all previously deprecated components and APIs
  - Updated component prop interfaces may require adjustments in your implementation, no prop-types support.
  - Minimum supported React version is now 18.0.0
  - Node.js 16+ is now required for development

  ## Improvements
  - Reduced bundle size by approximately 35%
  - Improved rendering performance across all components
  - Better tree-shaking support for more efficient application builds
  - Enhanced focus management and keyboard navigation
  - Component state management refactored for improved predictability

  ## Developer Experience
  - Improved error messages and debugging experience
  - Comprehensive TypeScript types for better IDE integration
  - Enhanced documentation with usage examples and migration guides
  - New testing utilities for components

  ## Documentation
  - Complete overhaul of component documentation
  - New interactive examples
  - Improved search functionality in documentation

  ## Housekeeping
  - Dependency updates across the board
  - Removed legacy polyfills and compatibility code
  - Streamlined internal architecture
  - Consolidated similar components into more flexible alternatives

  ## Bug Fixes
  - Fixed focus trap issues in modal components
  - Resolved state management inconsistencies in form components
  - Fixed various styling issues in dark mode
  - Addressed multiple accessibility concerns

  ## What's Next

  Our team is already working on exciting new features for upcoming releases. Stay tuned for announcements about:
  - Preparation for React 19 support.
  - Performance optimizations for large-scale applications
  - New components.

  ***

### Patch Changes

- e5cf6b6: React 19 Upgrade. Phase 1 - Upgrade to React 18.3
- cdba61c: Upgrade to vite 6.2

## 2.39.0

### Minor Changes

- 2277a23: Export component types for Typescript use

### Patch Changes

- cde9cb5: Update vite version to 6.0

## 2.38.2

### Patch Changes

- 106c2a4: Fix InputGroup styles when there are some Select elements inside.

## 2.38.1

### Patch Changes

- 150b32d: adjust node and npm deps that the version is open to the top

## 2.38.0

### Minor Changes

- 43fc5b7: Improve TS types and documentation again

## 2.37.0

### Minor Changes

- c450e60: Improve TS types and documentation

## 2.36.0

### Minor Changes

- c0d37b3: add PopupMenu component
  deprecate Menu, MenuItem, MenuSection, ContextMenu components
- b588973: Fix vite configuration to enable type consumption from @cloudoperators/juno-ui-components and fix Icon display name

## 2.35.2

### Patch Changes

- 6f6b742: Fix warnings in tests
- 212e32b: Fix errors in DateTimePicker
- 2191270: Migrate storybook to vite

## 2.35.1

### Patch Changes

- baccd3c: Import components styles manually in global.scss
- 2826334: Reintroduce Modal component stories removed during TypeScript migration

## 2.35.0

### Minor Changes

- 3c6ad30: Introduce types, deprecate other components, integrate new build system
- 3471a77: Marked AppIntro as deprecated in Storybook

### Patch Changes

- 87d57d7: Migrate docs to Typescript

## 2.34.0

### Minor Changes

- e96f612: Migrate DateTimePicker to TypeScript
- b12fa10: Migrate AppIntro to TypeScript
- fbd1880: Finalise Typescript migration for all non-deprecated components and clean up
- a3c43a0: Migrate the ThemeToggle component to TypeScript

### Patch Changes

- 6877281: Dependencies are upgraded to latest minor version.

## 2.33.0

### Minor Changes

- 8e6e94d: Migrate the Pagination component to TypeScript
- b99caff: Migrate ContentAreaToolbar, ContentContainer and ContentHeading components to TypeScript.
  Deprecate ContentWrapper.
- 5d186c7: Migrate Panel, PanelBody and PanelFooter components to TypeScript

### Patch Changes

- 385ebcf: Created HeaderContainer component to make PageHeader and TopNavigation sticky when scrolling the content. AppShell is also affected by this change.

## 2.32.0

### Minor Changes

- a0ee034: Migrate SecretText to TypeScript
- 8615024: Replace useEndlessScrollList from utils to ui-componetns and utils deprecation

## 2.31.0

### Minor Changes

- 0687bfa: Migrate ComboBox and ComboBoxOption to TypeScript
- 6bfeffe: Migrate Code component to TypeScript

## 2.30.0

### Minor Changes

- b1a5eb1: Migrate the ContextMenu component to TypeScript
- c9190d0: Migrate NativeSelect, NativeSelectionOption and NativeSelectOptionGroup components to TypeScript
- 18ebaba: Migrate Form, FormRow and FormSection components to TypeScript

## 2.29.0

### Minor Changes

- 63a951c: Migrate Grid, GridColumn and GridRow components to TypeScript
- 5a4e3d1: Migrate the Switch component to TypeScript
- 7cb142d: Migrate Menu, MenuItem and MenuSection components to Typescript (#237)
- a278544: Migrate AppShellProvider and CodeBlock to TypeScript

## 2.28.0

### Minor Changes

- 3e225b9: Migrate the InputGroup component to TypeScript

### Patch Changes

- d4167c9: Migrate Select component to typescript
- a304189: adds very high z-index (9999) to portal root container
- 02f06a1: Update packages to the latest patch versions.

## 2.27.0

### Minor Changes

- 4bcff19: Migrate the LoadingIndictor component to TypeScript and only allow 'size' that is valid and greater than zero
- 28a8d38: Migrate JsonViewer to TypeScript
- fb9146a: Migrate StyleProvider to TypeScript

### Patch Changes

- f6f054f: fixes z index stacking problems for PageHeader

## 2.26.0

### Minor Changes

- d55e192: Migrate the Breadcrumb and BreadcrumbItem components to Typescript

## 2.25.0

### Minor Changes

- bcb45f5: Migrate the Box component to TypeScript
- 3ec48c0: Migrate the Message component to TypeScript and disable automatic timeout for values less than one
- 3e21132: Migrate ShadowRoot component to TypeScript
- 436f35a: Migrate the Search Input component to TypeScript
- 24fec5c: Migrate StyleProvider to TypeScript
- aaea462: Migrate Modal component to TypeScript

### Patch Changes

- f307966: fix(ui): fix broken pageheader layout (#506)
- 4a9e17a: Bring JS Modal back until all portal logic has been fully migrated to TS. Render Panel in portal to fix z-index stacking for components rendered in portals.

## 2.24.0

### Minor Changes

- 97b08cb: Migrate the Badge component to TypeScript and remove its Critical variant
- bdee402: Migrate PortalProvider component to TypeScript

## 2.23.0

### Minor Changes

- aa185b4: Migrate Button component to TypeScript
- 4ded874: Pagination component now behaves as expected in controlled and uncontrolled mode. Various edge cases have defined behaviour now. Added disabled and loading state.

## 2.22.1

### Patch Changes

- a77c643: Fix MenuItem overflow within the ContextMenu component.

## 2.22.0

### Minor Changes

- 73f55e0: Migrate Stack component to TypeScript
- 44e88bf: Migrate TextInput component to TypeScript
- aa0bc95: Migrate Tabs and related components to TypeScript

## 2.21.0

### Minor Changes

- 68e3984: feat(ui): add pageheader custom logo
  - add `logo` prop that accepts a custom logo as a component to be rendered in a slot
  - move grid layout for pageheader for robust logo placement and sizing

- 8c3d471: feat(ui): add FormattedText component. Update: Removed package 'tailwindcss-typography' and added SCSS file to rebuild this behavior.
- e27e340: Migrate Spinner component to TypeScript
- 59c00bb: Migrate DataGrid to TypeScript

## 2.20.0

### Minor Changes

- 4ad82f4: Migrate AppShell and navigation components to TypeScript

## 2.19.0

### Minor Changes

- 8449754: Added new default logo for JunoUI into Storybook UI and component: PageHeader

### Patch Changes

- d1c14e2: Migrate Checkbox components to Typescript

## 2.18.0

### Minor Changes

- 502ec8f: Migrate Radio, RadioRow and RadioGroup components to TypeScript

### Patch Changes

- 990af5a: Introduce a ToolTip typescript version along with storybook doc type support
- ea09b68: fix(ui): add upload icon into icon lib
- 7f4d17a: fix(ui): when an icon is used in a button, ensure the icon title matches the button title

## 2.17.2

### Patch Changes

- e279c73: chore(ui): migrate Pill component to typescript
- 1abf467: chore(core): fix security deps problems
- 8c06648: Unify Typescript and Eslint config in one package

## 2.17.1

### Patch Changes

- 4d748f8: Fix Select menu placement on page bottom. Switch from `flip` to `autoPlacement` positioning strategy in headless-ui middleware.

## 2.17.0

### Minor Changes

- f9b09ec: The AppShell will now render a TopNavigation in embedded mode if passed.

  feat(ui) Appshell: render TopNavigation in embedded node if passed

- d4014b6: `wrapperClassName` prop added to the following components:
  - ComboBox
  - DateTimePicker
  - NativeSelect
  - Select
  - Switch
  - Textarea
  - TextInput

### Patch Changes

- 3abe6e4: fix(ui) fix complex form story: add `<PortalProvider />` to decorator to make sure the Select menu renders into a portal inside the scope of our <StyleProvider />`.

## 2.16.0

### Minor Changes

- ed9b963: Add ThemeToggle component, store current theme in local storage, take SecretText component out of WiP

### Patch Changes

- 3ca3d35: Update instructions in readme files

## 2.15.4

### Patch Changes

- 5102bf8: Update instructions in readme files

## 2.15.3

### Patch Changes

- Fix files config in package.json

## 2.15.2

### Patch Changes

- Update Version

## 2.15.1

### Patch Changes

- 79aedc3: Update patch version of all packages
- Add files to be contained in the release to files in package.json
