# juno skill spec

## Coverage and batch history

### Batch 1 — DataGrid (domain `data-display`)

A shared-spec skill set for the `@cloudoperators/juno-ui-components` DataGrid,
authored from the component source, Storybook stories, and the repository UX
guidelines (`docs/ux/datagrid.md`). One skill owns the rule set; two task skills
consume it.

- **`datagrid-spec`** (`packages/ui-components`). Task: _Display a collection of
  structured data in a DataGrid._ Owns the **DataGridSpec** — the single source
  of truth in `references/datagrid-spec.md`: the Input Schema, the Decision Trees
  (`DT-1`–`DT-9`) that deterministically resolve structure (columns, the
  three-zone header, rows, cells, state rows), and the Invariants
  (`INV-1`–`INV-22`). Also carries the mental model, column-sizing escalation, and
  when NOT to use a DataGrid. Supporting references: `component-props.md`,
  `fragment-library.md`.
- **`datagrid-build`** (`packages/ui-components`, requires `datagrid-spec`). Task:
  _Generate a DataGrid implementation from requirements._ Parses a BRD / feature
  list into a DataGridSpec, runs the Decision Trees forward, composes fragments,
  and emits code. Holds only build-specific procedure; cites spec rule IDs.
- **`datagrid-validate`** (`packages/ui-components`, requires `datagrid-spec`). Task:
  _Validate a DataGrid implementation against the DataGridSpec._ Reconstructs the
  intended spec from code, runs the same trees to compute the expected structure,
  diffs, and asserts the Invariants. Holds only the review procedure and findings
  format; cites spec rule IDs.

#### Update — predefined filters (2026-11, issue #2090)

Extended the DataGrid skills to cover **predefined filter tabs** (Zone 1), after
the pattern was documented in Storybook and `docs/ux/datagrid.md`:

- `FRAG:filter-tabs` corrected to the shipped form — `TabBar appearance="buttons"`
  controlled by an `activeFilterTab` state (was a bare `TabBar`).
- Added `INV-18` (capability parity: every tab must be reproducible via the Zone 2
  filters) and `INV-19` (an active tab is a scope layer, never mirrored as a filter
  pill; no reverse auto-activation).
- Tightened determinism so rendering filter tabs is never a judgement call: the
  schema is `filterTabs: { tabs: string[] } | null` (dropped the ambiguous bare
  boolean), DT-2/DT-3 gate on `filterTabs.tabs.length > 0`, and `INV-20` fixes
  render-if-and-only-if-present with tabs never inferred/invented. `datagrid-build`
  §1 forbids introducing `filterTabs` unless the requirements name concrete tabs.
  Invariant range is now `INV-1`–`INV-20`.
- `component-props.md` gained a `TabBar`/`TabBarItem` entry (appearance, activeItem,
  onActiveItemChange, label).
- `datagrid-build` adds the `activeFilterTab` state and a parse-time parity check;
  `datagrid-validate` asserts the new invariants (range bumped).
- Added `DataGridHeader.stories.tsx` and `DataGridPattern.stories.tsx` as tracked
  sources of the `datagrid-spec` skill (the header/pattern compositions now live there).

#### Update: arrangement wrappers scoped to Zone 1 (2026-12, issue #2260)

Adopted the `InputRow` / `FunctionalGroup` arrangement wrappers (#2249) and scoped
where they may appear, so every bare `Stack` in the spec is intentional:

- Added `INV-22` (`INV-21` is the label spelling rule from #2252): `InputRow` and `FunctionalGroup` appear only in the Zone 1
  rightGroup (sort control plus, when both exist, the overflow-menu +
  primary-action pair as a named exception to `docs/ux/page-level-actions.md`).
  The Zone 2 topRow, the filter pill row and all Zone 3 groups stay bare `Stack`s.
  Invariant range is now `INV-1`–`INV-22`.
- `FRAG:filter-pills` stays `<Stack gap="2" wrap>`; `fragment-library.md` points to
  `INV-22` below the Zone 1 shell; `component-props.md` documents both wrappers.
- `datagrid-validate` flags any `InputRow` / `FunctionalGroup` outside Zone 1.

#### Update — nested skill directories (2026-11, issue #2145)

Restructured the three skills under a single parent directory per component. The
hub skill `datagrid` was renamed to `datagrid-spec` and moved into
`skills/datagrid/datagrid-spec/`, alongside sibling `skills/datagrid/datagrid-build/`
and `skills/datagrid/datagrid-validate/`. The shared `references/` now lives under
the spec skill that owns it (`skills/datagrid/datagrid-spec/references/`), because
Intent resolves a skill's references only at `<skillDir>/references/`. The task
skills now `require: [datagrid-spec]` and point their `sources` at
`skills/datagrid/datagrid-spec/references/datagrid-spec.md`. This is the convention
every future component skill set follows.

### Decisions

- **Task-oriented, not component-oriented.** Skills map to developer tasks, not
  to each of the ~106 components.
- **One rule set, two directions.** Everything that defines what a correct
  DataGrid is lives once in `datagrid-spec.md`, as constraints on the output
  (`DT-n`, `INV-n`) rather than build steps. `datagrid-build` applies it forward;
  `datagrid-validate` checks against it. Both `require` the `datagrid-spec` skill and
  cite rule IDs instead of restating rules, so there is a single source of truth.
- **Header composition stays in the spec.** An earlier plan split the three-zone
  header (filters / search / sorting / bulk actions) into a separate
  `datagrid-filters-toolbar` skill. That was dropped: the header is fully captured
  by Decision Trees `DT-2`–`DT-5` and the zone/filter/pill fragments in the shared
  spec, so a separate skill would have been a second home for the same rules. The
  key non-obvious facts it would have carried — there is no `Filter` component
  (filters are composed from `Select`/`ComboBox`/`InputGroup`/`SearchInput`/`Pill`),
  only Zones 2–3 use `DataGridToolbar`, Zone 1 is a bare `Stack`, the tri-state
  select-all and "X of Y" count rules — all live in `datagrid-spec.md`.
- **Source of UX truth.** `docs/ux/datagrid.md` is the normative source for the
  zone model; its guidance is embedded in the skill body rather than linked,
  because Intent requires relative links to stay inside the package and the UX
  docs live at the repository root.
- **Typecheck strategy.** Minimal import/render examples are left typechecked
  against the package types; composition-heavy illustrative fragments are marked
  `tsx no-check`.

### Checks recorded

- `intent validate packages/ui-components/skills` → 3/3 passed, including TS/TSX
  fence typechecks against the package's built declarations.
- Discovery descriptions reviewed for realistic task matching.

### Remaining work (future batches)

- Extend to adjacent data-display tasks (pagination/`DataGridFoot`, row
  selection state management, empty/loading/error states via `Status`/`Message`).
- Broaden beyond data-display: layout (`AppShell`/`Container`/`Stack`), forms,
  semantic color tokens and variants.

- **`status-spec`** (`packages/ui-components`). Task: _Communicate a non-data state (loading, error, empty, no-matches) using the Status component._ Owns the **StatusSpec** — the single source of truth in `references/status-spec.md`: the prop API, status value selection rules, copy resolution priority chain, placement context rules (standalone vs. DataGrid), and Invariants (`INV-1`–`INV-8`).
- **`status-build`** (`packages/ui-components`, requires `status-spec`). Task: _Generate correct Status usage from a described application state._ Maps the situation and context to props, applies copy defaults or overrides, and emits the correct usage (with DataGrid wrapper when needed). Holds only the build procedure; cites spec rule IDs.
- **`status-validate`** (`packages/ui-components`, requires `status-spec`). Task: _Check an existing Status usage against the StatusSpec._ Verifies status value, copy casing, placement wrapper, and asserts Invariants `INV-1`–`INV-8`. Holds only the review procedure and findings format; cites spec rule IDs.

### Batch — Messages & Notifications (domain `feedback`, issue #2194)

First set outside `data-display`, establishing the `feedback` domain.

- **`messages-and-notifications-spec`** (`packages/ui-components`). Task: _Choose and compose the correct feedback mechanism (Message vs. Notification)._ Owns the **MessagesAndNotificationsSpec** — the single source of truth in `references/messages-and-notifications-spec.md`: the two-mechanism model, the mechanism selection table, the `Message` prop API, the `toast()`/`NotificationManager` API, and Invariants (`MN-1`–`MN-10`). Sources the `Message`, `Toast`, and `NotificationManager` component files.
- **`messages-and-notifications-build`** (`packages/ui-components`, requires `messages-and-notifications-spec`). Task: _Generate correct Message or Notification usage from a described situation._ Picks the mechanism, variant, copy, and dismissal behaviour, and emits the usage with setup notes. Holds only the build procedure; cites spec rule IDs.
- **`messages-and-notifications-validate`** (`packages/ui-components`, requires `messages-and-notifications-spec`). Task: _Check an existing Message or Notification usage against the MessagesAndNotificationsSpec._ Verifies mechanism fit, dismissal behaviour, content/variant, and asserts Invariants `MN-1`–`MN-10`. Holds only the review procedure and findings format; cites spec rule IDs.
- Formalized the Status boundary: `status-spec` now cites `MN-1`/`MN-9` at its "use a dedicated component" handoff, and `MN-9` points back at `status-spec` `INV-1`.

### Batch — Semantic Variants (domain `foundations`, issue #2215)

First **horizontal topic** skill, and the pilot for the two-plane architecture: one aspect (the semantic `variant`) across many components, rather than one component across every aspect. It establishes the `foundations` domain and the `-spec` + `-review` **pair** shape — no `-build`, because a topic has no single artifact to scaffold.

- **`semantic-variants-spec`** (`packages/ui-components`). Task: _Choose the correct semantic variant across Juno components using the SemanticVariantsSpec._ Owns the **SemanticVariantsSpec** — the single source of truth in `references/semantic-variants-spec.md`: the five variant meanings, the communication vs. validation planes, the in/out-of-scope component lists (semantic vs. visual `variant` props), and Invariants (`SEMV-1`–`SEMV-5`). Sources the four communication-plane components (`Message`, `Toast`, `Badge`, `Box`).
- **`semantic-variants-review`** (`packages/ui-components`, requires `semantic-variants-spec`). Task: _Sweep a change for semantic-variant misuse against the SemanticVariantsSpec._ A cross-cutting sweep (not a single-usage validate): collects every in-scope semantic-variant usage in a diff/view, excludes visual variants, and judges each by intent. Holds only the sweep procedure and findings format; cites spec rule IDs. Its `sources` point at the spec reference — the single drift edge for the topic.

Architecture decisions:

- **Two planes, drift edge on the sweep.** Component specs may cite `SEMV-*` in prose but must not add the semantic-variants reference to their own `sources`; only `semantic-variants-review` sources it. A rulebook edit therefore re-reviews one skill (the sweep), not every component that uses a variant — O(1), not O(N).
- **Pair, not triad.** Deliberate exception to the always-3-per-component rule; topics drop `-build`.
- **Scope boundary made explicit** so the sweep does not false-positive: visual `variant` props (`Button`, `Select`), `Status` data-state values, `Badge` `default`, and `Tabs`/`TabBar` appearance are out of scope (`SEMV-5`). The validation plane (`errortext`/`successtext`) is a binary state, in scope for `SEMV-4` only.

### Checks recorded

- `intent validate skills` → structural checks pass for both new skills; the spec entry carries its `references/semantic-variants-spec.md`.
- Component binding verified empirically against the library: only `Message`, `Toast`, `Badge`, `Box` expose the full five-value semantic `variant` type (`Icon` dropped — no `variant` prop).

### Batch — UX Docs (domain `foundations`)

First **documentation-reference** skill: it carries no rule set of its own and scaffolds nothing. It publishes the monorepo-level `docs/ux` design documentation with the package and routes an agent to the right guideline for a layout or pattern decision.

- **`ux-docs`** (`packages/ui-components`). Tasks: _Choose a Juno page layout and AppShell structure_, _Select the correct Juno UX pattern_, and _Apply Juno application design guidelines_. A single `lifecycle`-type skill (no `-build`/`-validate`): the content is prose design guidance, not a component artifact, so there is nothing to generate or rule-check. The body is a topic→file index into `references/ux/`; the docs themselves are the content.

Architecture decisions:

- **References are a published copy, `docs/ux` is the source of truth, and the copy is not tracked in Git.** `references/ux/` is a copy of the monorepo `docs/ux` (markdown only — images omitted for now), produced at publish time. The repo does not commit it (it is gitignored), so the docs are not duplicated in Git.
- **SKILL.md references the docs by inline path, not Markdown links, and declares no `references:` in the tree.** This is required to keep `intent validate` green on a clean checkout where the copy is absent: a Markdown link to a missing `references/ux/*.md` fails validation, and a tree `references:` list of absent files fails too. Inline paths validate in both states.
- **Fallback instruction in the body:** read a document from `references/ux/`; if that directory is absent (e.g. in the monorepo), read the same filename under the repo-root `docs/ux/`.
- **`sources` omitted.** The only on-disk source would be the untracked copy; the real source `docs/ux` is outside the package and in the review `ignore` list. The skill carries no rule set to drift against.
- **Complements, does not duplicate, the component skills.** Where a pattern has a rule-enforcing skill (datagrid, status, messages-and-notifications, semantic-variants), the guideline chooses the approach and the component skill enforces the implementation; the body cross-links to them.

### Checks recorded

- `intent validate skills` → structural checks pass on a clean checkout (copy absent); SKILL.md uses inline paths, so no unresolved links.
- Resolved: `prepack`/`postpack` added to package.json wire the `docs/ux` → `references/ux/` copy into publishing, so the installed package ships the guidelines.
- Accepted blind spot: the review drift snapshot tracks only the index `docs/ux/0_contents.md`. Content changes to individual guideline files (e.g. `forms.md`, `interaction-guidelines.md`) do not trigger a stale-skill review unless the index is also touched. This is intentional — a single index source keeps `intent validate` green when the copy is absent; snapshotting all 40+ docs would couple the skill to files it does not own.
