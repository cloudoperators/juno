---
name: ux-guidelines
description: >-
  Use when designing or building a Juno UI application and you need Juno's
  official UX/UI guidance — how to lay out a page and the AppShell, which pattern
  to use for data grids, forms, wizards, modals, navigation, authentication,
  messages and notifications, and how to handle error/loading/empty states,
  transient progress, interaction, UX writing, and accessibility. Consult these
  guidelines before choosing a layout or pattern so the UI follows Juno
  conventions. For the component prop API and live examples see the Storybook;
  for the enforced rules of a specific component use that component's spec skill
  (e.g. datagrid-spec, status-spec, messages-and-notifications-spec).
metadata:
  purpose: >-
    Give an agent building a Juno UI access to Juno's official UX/UI design
    documentation (foundations, layout, patterns, and application design
    guidelines) so it can make Juno-consistent layout and pattern decisions. The
    documentation is the monorepo-level docs/ux, published with this package
    under references/ux/.
  type: lifecycle
  library: "@cloudoperators/juno-ui-components"
  library_version: 9.10.0
sources:
  - "cloudoperators/juno:docs/ux/0_contents.md"
---

Juno's official UX/UI documentation. It is the design-level counterpart to the
component skills: it explains **which** layout and pattern to use and **why**,
while the component spec/build/validate skills enforce the **rules** of a single
component, and the Storybook (https://cloudoperators.github.io/juno/) documents
the prop API.

Read the relevant guideline **before** you decide a page's layout or pick a
pattern — not after writing the code.

## Where to find the documents

The guideline documents are referenced below by path. **Do not assume they are
committed next to this skill** — they are a copy that is published with the
package. To open one:

1. Look under this skill's `references/ux/` directory (where it is published in
   the installed package).
2. If `references/ux/` is missing (e.g. you are in the Juno monorepo, where the
   copy is not tracked in Git), read the source of truth at the monorepo root:
   `docs/ux/` — the same filenames apply (e.g. `references/ux/forms.md` ⇔
   `docs/ux/forms.md`).

`docs/ux/` is always the source of truth. Every path below is given relative to
`references/ux/`; strip that prefix and prepend `docs/ux/` to read it in the
monorepo.

## Start from the index

`references/ux/0_contents.md` is the full table of contents and the
authoritative map of the documentation. Open it first when you are unsure which
topic covers the task, then follow its links.

## Foundations — read before building anything

- `references/ux/introduction.md` and
  `references/ux/getting-started-with-juno-ui-components.md` — what Juno is and
  how to begin. Read once when new to Juno.
- `references/ux/foundations.md` — gateway to the core concepts:
  `references/ux/core-concepts.md`, `references/ux/layout-fundamentals.md`,
  `references/ux/navigation-fundamentals.md`, `references/ux/the-appshell.md`,
  and `references/ux/semantic-variants.md`. Read semantic variants before
  choosing an `info`/`success`/`warning`/`error`/`danger` tone.

## Lay out the application

Read `references/ux/layout-and-application-structure.md` before structuring a
page, then the layout that applies:

- `references/ux/juno-layout.md` — the standard Juno layout.
- `references/ux/embedded-application-layout.md` — when the app is embedded in a
  host.
- `references/ux/legacy-application-layout.md` — only for existing apps on the
  legacy layout.
- Page elements: `references/ux/page-layout-elements.md`,
  `references/ux/page-header.md`, `references/ux/page-content-area.md`,
  `references/ux/page-level-actions.md`, `references/ux/page-footer.md`.

## Pick a UX pattern

`references/ux/ux-patterns.md` lists the patterns. Open the one that matches the
task:

- Data tables → `references/ux/datagrid.md`
- Forms → `references/ux/forms.md`
- Multi-step flows → `references/ux/wizard.md`
- Inline add/edit/delete → `references/ux/inline-adding-editing-and-deleting.md`
- Modals → `references/ux/modals.md`
- Popup / overflow menus → `references/ux/popup-and-overflow-menus.md`
- Messages & notifications → `references/ux/messages-and-notifications.md`
- Box → `references/ux/box.md`
- Page and user flow → `references/ux/page-and-user-flow.md`
- Navigation → `references/ux/navigation.md`,
  `references/ux/navigation-side-navigation.md`
- Auth & access → `references/ux/authentication-and-access.md`,
  `references/ux/sign-in.md`, `references/ux/ui-for-unauthorized-users.md`

## Apply the design guidelines

`references/ux/application-design-guidelines.md` covers consistency beyond
visuals. Read the relevant one while implementing:

- `references/ux/interaction-guidelines.md`
- `references/ux/ux-writing-content-design.md` — before writing any user-facing
  copy.
- `references/ux/error-handling-loading-empty-states.md` — before handling
  error, loading, empty, or no-matches states.
- `references/ux/transient-states-and-progress.md`
- `references/ux/accessibility.md` — consult for every interactive UI.

## Reference

- `references/ux/versioning-and-deprecation-policy.md`
- `references/ux/resources.md` — repo, Storybook, and related links.
- `references/ux/glossary.md` — Juno terminology.

## Relationship to the component skills

Several patterns also have dedicated, rule-enforcing skills in this package.
When a pattern has one, use the guideline here to decide the approach and the
component skill to get the implementation right:

- DataGrid → `datagrid-spec` / `datagrid-build` / `datagrid-validate`
- Status (loading/error/empty/no-matches) → `status-spec` / `status-build` / `status-validate`
- Messages & notifications → `messages-and-notifications-spec` / `-build` / `-validate`
- Semantic variants → `semantic-variants-spec` / `semantic-variants-review`

## Keeping the copy current

`references/ux/` is a published copy of the monorepo-level `docs/ux` (markdown
only); the copy is **not** tracked in Git and is produced at publish time. Edit
`docs/ux`, never the copy.
