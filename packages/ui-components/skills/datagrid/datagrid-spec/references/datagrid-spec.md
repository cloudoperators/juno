# DataGridSpec — Juno DataGrid composition rule set

The single source of truth for how a Juno DataGrid is composed. This file
declares _what a correct DataGrid is_, independent of task. It is consumed by:

- **datagrid-build** — resolves a spec into code by running the Decision Trees forward.
- **datagrid-validate** — checks code by running the same trees and asserting the Invariants.

Rules are stated as **constraints on the output**, never as build steps, so they
read identically in both directions. Every rule has a stable ID (`DT-n`, `INV-n`);
cite these IDs from other skills instead of copying rule text.

Supporting references in this skill: [component-props.md](component-props.md),
[fragment-library.md](fragment-library.md).

## Scope

**In scope:** DataGrid, its header (Zones 1–3), DataGridRow and DataGridCell
content, state rows (loading / error / empty).

**Out of scope:** Pagination, page layout shells, navigation, modals, panels,
forms, detail views, app wrappers, `DataGridFoot` (see `INV-12`). These are the
responsibility of the consuming component, not of a DataGrid.

---

## Input Schema

The canonical shape a DataGrid requirement resolves to. `datagrid-build` parses
input _into_ this; `datagrid-validate` reconstructs it _from_ code (or is handed
it). Every Decision Tree operates on this structure.

```ts
interface DataGridSpec {
  entity: {
    name: string // singular, e.g. "server"
    namePlural: string // plural, e.g. "servers"
  }

  columns: ColumnDef[] // in BRD order, before DT-1 reorders them

  features: {
    sorting: boolean | { fields: string[] } // fields are ColumnDef.field keys; each sort option's displayed label is that column's label (INV-21)
    filtering: boolean | { fields: FilterFieldDef[] }
    search: boolean | { placeholder?: string }
    bulkActions: boolean | { actions: string[] }
    rowActions: string[] // per-row overflow menu items; [] means "use default"
    suppressActionColumn: boolean // true = explicitly omit the action column even when rowClick=true
    rowClick: boolean // whole row is clickable (navigate or open panel)
    primaryAction: string | null // label for Zone 1 create button; null = omit
    overflowActions: string[] // Zone 1 overflow menu items; [] = omit
    filterTabs: { tabs: string[] } | null // predefined filter tabs in Zone 1; null = none. Tabs must be reproducible via filtering (INV-18) and are never inferred (INV-20)
    itemCount: boolean
    refresh: boolean
    permissions: PermissionGate[] // optional; elements to render conditionally
  }
}

interface ColumnDef {
  field: string // key on the data item
  label: string // column header text; sort/filter controls that target this column reuse this exact string — except a composite header (e.g. "Name / ID"), where each control uses its property token (INV-21)
  type: "text" | "status" | "id" | "boolean" | "date" | "number"
  primary?: boolean // true = primary identifier (name, title, etc.)
  bold?: boolean // render cell value in bold — must be explicitly specified; never inferred from primary or any other field
  statusVariantMap?: Record<string, "info" | "warning" | "error" | "success" | "danger">
  // Must be explicitly provided to enable Badge rendering; omitting it renders plain text.
  labelMap?: Record<string, string>
  // Maps raw values to display strings. Applies to "boolean" and "status" types.
  // For boolean columns: keys are "true" and "false" (String(value)), e.g. { "true": "Up", "false": "Down" }
  // For status columns: keys are the raw API values, e.g. { "ACTIVE": "Active", "ERROR": "Error" }
  // Unmapped values fall back to the type default ("Yes"/"No" for boolean, raw value for status).
  // Must be explicitly provided; never inferred.
  transform?: "arrayLength"
  // Known value transform applied before rendering. Applies to "number" type.
  // "arrayLength": item[field] is an array; renders item[field].length rather than the array itself.
  // Must be explicitly specified; never inferred from the field type or name.
}

interface FilterFieldDef {
  field: string
  label: string // matches the targeted column header's spelling; for a composite "Name / ID" column, the individual property token ("Name", "ID") (INV-21)
  options: { value: string; label: string }[] // option label must match the column's displayed cell value, post-labelMap (INV-21)
}

interface PermissionGate {
  element: "bulkActions" | "checkboxes" | "primaryAction" | "rowActions"
  condition: string // description of the permission check (free-text)
}
```

---

## Decision Trees

Deterministic: one `DataGridSpec` → exactly one correct structure. Build evaluates
them in order to emit; validate evaluates them to compute the _expected_ structure
and diffs it against the actual code. Later trees consume outputs of earlier ones.

---

**DT-1: Column Assembly**
Inputs: `spec.columns[]`, `spec.features.bulkActions`, `spec.features.rowActions`
Outputs: `columnOrder[]`, `columns` (number), `minContentColumns` (number[])

```
1. assembled ← []

2. IF spec.features.bulkActions:
     assembled.push({ id: "_select", label: "", tight: true })

3. primaryCol ← first col in spec.columns where col.primary = true
   IF primaryCol EXISTS:
     assembled.push(primaryCol)

4. statusCols ← spec.columns where col.type = "status"
   assembled.push(...statusCols in BRD order)

5. remaining ← spec.columns
               MINUS { primaryCol }
               MINUS { ...statusCols }
   assembled.push(...remaining in BRD order)

6. ACTION COLUMN DEFAULT RULE:
   IF spec.features.rowActions is non-empty:
     effectiveActions ← spec.features.rowActions
   ELSE IF spec.features.rowClick = true
        AND spec.features.suppressActionColumn ≠ true:
     effectiveActions ← ["Show Details"]   // standard default
   ELSE:
     effectiveActions ← []

   IF effectiveActions is non-empty:
     assembled.push({ id: "_actions", label: "", tight: true,
                      actions: effectiveActions })

   Note: the action column is the DEFAULT when rowClick = true. Relying solely
   on row click without an action column (suppressActionColumn = true) is a
   legitimate consumer design choice and is not a violation. Whether to surface
   the navigation affordance as an explicit overflow-menu item is the consuming
   component's responsibility. Exact label wording for the action (e.g.
   "Show Details", "View [Entity]") is out of scope for this skill and should be
   governed by consumer-side guardrails.

Resolve outputs:
  columnOrder      ← assembled
  columns          ← assembled.length
  minContentColumns ← zero-based indices of all entries where tight = true
```

---

**DT-2: Header Zone Inclusion**
Inputs: `spec.features.*`
Outputs: `zone1` (bool), `zone2` (bool), `zone3` (bool), `renderHeader` (bool)

```
zone1 ← (spec.features.filterTabs AND spec.features.filterTabs.tabs.length > 0)
      OR spec.features.sorting
      OR spec.features.primaryAction IS non-null
      OR spec.features.overflowActions IS non-empty

zone2 ← spec.features.filtering
      OR spec.features.search

zone3 ← spec.features.bulkActions
      OR spec.features.itemCount
      OR spec.features.refresh

renderHeader ← zone1 OR zone2 OR zone3

Rule: if a zone evaluates to false, do not render it at all —
      do not render an empty DataGridToolbar or an empty Stack.
```

---

**DT-3: Zone 1 Contents**
Inputs: `spec.features.filterTabs`, `spec.features.sorting`, `spec.features.overflowActions`, `spec.features.primaryAction`
Outputs: `leftGroup[]`, `rightGroup[]`, `stackDistribution`

```
1. leftGroup ← []
   rightGroup ← []

2. IF spec.features.filterTabs AND spec.features.filterTabs.tabs.length > 0:
     leftGroup.push(FRAG:filter-tabs)
     // filter tabs use TabBar appearance="buttons" + activeFilterTab state.
     // filterTabs requires filtering (INV-18); the tab never adds a pill (INV-19).
     // render IFF a non-empty tabs array is present; never infer tabs (INV-20).

3. IF spec.features.sorting:
     rightGroup.push(FRAG:sorting)
     // each sort SelectOption label is the targeted column's label, verbatim — or the property token for a composite header (INV-21)

4. IF spec.features.overflowActions non-empty:
     rightGroup.push(FRAG:overflow-menu)

5. IF spec.features.primaryAction IS non-null:
     rightGroup.push(FRAG:primary-action)

6. stackDistribution:
   IF leftGroup non-empty AND rightGroup non-empty → "between"
   IF leftGroup empty     AND rightGroup non-empty → "end"
   IF leftGroup non-empty AND rightGroup empty     → "start"
```

---

**DT-4: Zone 2 Contents**
Inputs: `spec.features.filtering`, `spec.features.search`
Outputs: `topRowItems[]`, `topRowDistribution`, `showPillsRow` (bool)

```
1. topRowItems ← []

2. IF spec.features.filtering:
     topRowItems.push(FRAG:filter)
     // "Filter by" option labels reuse the targeted column's label (the property
     // token for a composite header); option values reuse the displayed cell
     // value, post-labelMap (INV-21)

3. IF spec.features.search:
     topRowItems.push(FRAG:search)

4. topRowDistribution:
   IF filtering AND search     → "between"
   IF filtering AND NOT search → "start"
   IF NOT filtering AND search → "end"

5. showPillsRow ← spec.features.filtering = true
   (the pill row is always included in the template when filtering is
    enabled; it is conditionally rendered at runtime when filters are active)
   Note: pills reflect only manually-set filters. An active predefined filter
   tab never adds a pill here (INV-19). A pill's pillKey reuses the filter
   field label and its pillValue the displayed value, both verbatim (INV-21).
```

---

**DT-5: Zone 3 Contents**
Inputs: `spec.features.bulkActions`, `spec.features.itemCount`, `spec.features.refresh`
Outputs: `groups[]`, `stackDistribution`

```
1. groups ← []

2. IF spec.features.bulkActions:
     groups.push({ slot: "left", content: FRAG:bulk-actions })

3. IF spec.features.itemCount:
     groups.push({ slot: "center", content: FRAG:item-count })

4. IF spec.features.refresh:
     groups.push({ slot: "right", content: FRAG:refresh })

5. stackDistribution:
   IF groups.length >= 2 → "between"
   IF groups.length  = 1 → "start"

   Note: when fewer than three groups are present, their physical positions
   shift. This is an accepted tradeoff of the composition approach.
```

---

**DT-6: DataGridRow Configuration**
Inputs: `spec.features.rowClick`, `spec.features.bulkActions`, `item`
Outputs: `rowProps{}`, `stopPropagationRequired` (bool)

```
1. rowProps ← { key: item.id }

2. IF spec.features.rowClick:
     rowProps.onClick ← () => handleRowClick(item)

3. IF spec.features.bulkActions:
     rowProps.isSelected ← !!selected[item.id]

4. stopPropagationRequired ← spec.features.rowClick = true

5. IF stopPropagationRequired:
     EVERY interactive element inside this row MUST call e.stopPropagation()
     on its own event handler (onChange, onClick, etc.)
     Applies to: Checkbox onChange, PopupMenu toggle onClick,
                 Button onClick, Link onClick, PopupMenuItem onClick
```

---

**DT-7: DataGrid Body State Rows**
Inputs: `spec.features.filtering`, `spec.features.search`, `DT-1.columns` (number)
Outputs: ordered list of conditional JSX blocks inside `<DataGrid>`

```
colSpan ← DT-1.columns

Render these blocks in the following fixed order, each guarded
by its own condition:

1. Loading (always include):
   IF isLoading:
     → FRAG:state-loading  (colSpan)

2. Error (always include):
   IF isError AND NOT isLoading:
     → FRAG:state-error  (colSpan)

3. Empty – no data (always include):
   IF NOT isLoading AND NOT isError AND items.length = 0:
     → FRAG:state-empty  (colSpan)

4. Empty – no matches (include ONLY if filtering OR search is enabled):
   This variant is shown when the grid has data but the current
   filters/search return zero results. Distinguish via a runtime flag
   (e.g. hasActiveFilters) rather than relying on items.length alone.
   IF spec.features.filtering OR spec.features.search:
     IF NOT isLoading AND NOT isError AND items.length = 0 AND hasActiveFilters:
       → FRAG:state-empty-filtered  (colSpan)
   Note: replace state-empty with state-empty-filtered when hasActiveFilters.

   Alternative for loading and error: an early return before the DataGrid renders
   is also valid (Status outside DataGrid entirely). Use when the column header
   need not stay visible during the transient state.

5. Data rows:
   IF NOT isLoading AND NOT isError AND items.length > 0:
     → items.map(item => row per DT-6 + DT-8)
```

---

**DT-8: Cell Content Rendering**
Inputs: `col` (from DT-1.columnOrder), `item`, `DT-6.stopPropagationRequired`, `hasSeparateIdColumn` (bool — true if any col.type = "id" exists)
Outputs: JSX for one `DataGridCell`

```
SWITCH col.id:

  "_select":
    → FRAG:cell-checkbox
      checked     ← !!selected[item.id]
      aria-label  ← "Select {item[primaryField] ?? item.id}"
      IF stopPropagationRequired: onChange calls e.stopPropagation()

  "_actions":
    → FRAG:cell-actions
      effectiveActions ← from DT-1 step 6 (spec.features.rowActions or ["Show Details"])
      IF effectiveActions = ["Show Details"] (default):
        PopupMenuItem onClick ← (e) => { e.stopPropagation(); handleRowClick(item) }
        (same handler as the row click — the menu item and the row are equivalent entry points)
      ELSE:
        items ← effectiveActions
        IF stopPropagationRequired: each PopupMenuItem onClick calls e.stopPropagation()

      Note: even when effectiveActions contains a single item, the action column
      always uses an OverflowMenu (PopupMenu) — never a bare inline button.
      Repeating an identical button across every row adds visual noise and
      inconsistency. See docs/ux/datagrid.md and docs/ux/popup-and-overflow-menus.md.

  any other col:
    value ← item[col.field]

    SWITCH col.type:

      "text":
        IF col.primary:
          IF NOT hasSeparateIdColumn → display: value ?? item.id
          IF hasSeparateIdColumn     → display: value ?? "- -"
        ELSE:
          display: value ?? "- -"
        IF col.bold → <strong>{display}</strong>
        ELSE        → {display}
        Note: the single value above is the DEFAULT cell content. A consuming
        component MAY instead render a composite primary cell — e.g. the primary
        value with a subordinate secondary line such as the item's id. This spec
        does not prescribe, require, or forbid any particular composition: the
        layout, styling, copy, and accessibility of a composite cell are the
        consuming component's responsibility (see INV-17). The default
        single-value rendering applies whenever the consumer supplies none.
        When such a composite surfaces several labelled properties under one
        header (e.g. a "Name / ID" column), controls that target it follow the
        composite-header rule in INV-21.

      "status":
        display ← col.labelMap
          ? (col.labelMap[value] ?? value ?? "- -")
          : (value ?? "- -")
        IF col.statusVariantMap is explicitly provided:
          → <Badge variant={statusVariantMap[value]}>{display}</Badge>
        ELSE:
          → {display}
        Note: plain text is the default. Badge is only used when statusVariantMap
        is explicitly provided. labelMap and statusVariantMap are independent —
        both can be set simultaneously (labelMap controls the label text inside
        the Badge; statusVariantMap controls the Badge variant).

      "id":
        → {value ?? "- -"}
        Note: truncation, copy buttons, and clipboard interactions are not
        part of the DataGrid pattern. Render the raw value only; the consuming
        component is responsible for any copy affordance.

      "boolean":
        display ← col.labelMap
          ? (col.labelMap[String(value)] ?? (value ? "Yes" : "No"))
          : (value ? "Yes" : "No")
        IF col.displayAs = "badge":
          → <Badge>{display}</Badge>
        ELSE:
          → {display}

      "date":
        → formatted date string ?? "- -"

      "number":
        IF col.transform = "arrayLength":
          → {item[col.field]?.length ?? 0}
        ELSE:
          → {item[col.field] ?? "- -"}
```

---

**DT-9: Bulk Select-All Checkbox State**
Inputs: `selected` (Record<string, boolean>), `items[]`
Outputs: `checked` (bool), `indeterminate` (bool), `handleSelectAll` ()

```
selectedCount ← Object.values(selected).filter(Boolean).length
totalCount    ← items.length

checked:
  IF selectedCount > 0 AND selectedCount = totalCount → true
  ELSE                                                → false

indeterminate:
  IF selectedCount > 0 AND selectedCount < totalCount → true
  ELSE                                                → false

handleSelectAll:
  IF checked = true (all selected):
    → set selected ← {}
  ELSE (none or some selected):
    → set selected ← Object.fromEntries(items.map(i => [i.id, true]))
```

---

## Invariants

Assertions that must hold in every valid output regardless of which DT paths were
taken. Build must satisfy each; validate checks each against the code and cites
the ID on failure.

- **INV-1** `DataGrid[columns]` equals the number of cells in every `DataGridRow`, accounting for `colSpan`. State rows must use `colSpan={columns}` to span all columns.
- **INV-2** Every index in `minContentColumns` is a valid zero-based column index (≥ 0 and < `columns`).
- **INV-3** Zone 1 is wrapped in a bare `Stack`. It is never wrapped in `DataGridToolbar`.
- **INV-4** Zones 2 and 3 are each wrapped in their own `DataGridToolbar`. They are never merged into one.
- **INV-5** The outer shell is `<Stack direction="vertical" className="juno-pattern-datagrid-outer">`.
- **INV-6** The header shell is `<Stack direction="vertical" className="juno-pattern-datagrid-header">`.
- **INV-7** An empty cell value is always `- -` (two hyphens, space-separated). Never `null`, `undefined`, `""`, `—`, or `N/A`.
- **INV-8** When `PopupMenu` is used anywhere, the consuming component tree must be wrapped in `PortalProvider`.
- **INV-9** When `DataGridRow` has `onClick`, every interactive child element calls `e.stopPropagation()` on its own handler.
- **INV-10** The checkbox column (`_select`) and action column (`_actions`) always have an empty `<DataGridHeadCell />` — no label.
- **INV-11** Column header labels are nouns or noun phrases. Verbs belong in action buttons, not column headers.
- **INV-12** `DataGridFoot` must not be generated unless explicitly requested; flag it as WiP if used.
- **INV-13** `gridColumnTemplate` is only used when `columnMinSize` / `columnMaxSize` / `minContentColumns` cannot achieve the required layout. Do not use it as a default.
- **INV-14** Elements gated by permissions (bulk actions, checkboxes, primary action) are conditionally rendered — not disabled. If a user lacks permission for all bulk actions, neither the checkboxes nor the Zone 3 bulk-actions group is rendered.
- **INV-15** The action column (`_actions`), when present, is always sized to min-content — its index is always included in `minContentColumns`. It must never stretch to fill available space.
- **INV-16** `col.bold` is never inferred or defaulted. A cell renders bold only when `col.bold = true` is explicitly present in the spec. `primary = true` does not imply bold.
- **INV-17** Only components listed in the Fragment Library or the Component Props Reference may appear in output. Do not use any component not documented in this skill — not from memory, not from BRD copy, not from naming intuition. If a requirement cannot be met with the documented components, say so explicitly and leave the implementation to the consuming component. This component allowlist constrains only the output this skill itself emits; it does not restrict the internal content of a cell a consuming component composes (e.g. a composite primary cell per `DT-8`). Consumer-owned cell content is out of scope for this skill and for `datagrid-validate`.
- **INV-18** Every predefined filter tab (`spec.features.filterTabs`) must be reproducible by hand through the Zone 2 filter controls. A `filterTabs` feature therefore requires `filtering` (`DT-4`) to be enabled with field(s)/option(s) that can express each tab. A predefined filter tab that cannot be reconstructed from the available filters is invalid — do not emit it; flag the requirement instead. Predefined filter tabs are a shortcut for frequent subsets, never a filter that is otherwise unreachable.
- **INV-19** An active predefined filter tab is never mirrored as a filter `Pill`. Selecting a tab narrows the data (communicated by the active-tab highlight and the `FRAG:item-count` "X of Y") but must not populate the Zone 2 filter controls or add a pill to `FRAG:filter-pills`. Predefined filter tabs (Zone 1) and filter pills (Zone 2) are distinct layers: pills record only filters the user set manually, and a tab is never auto-activated by manually reconstructing its filter set.
- **INV-20** Predefined filter tabs render if and only if `spec.features.filterTabs` is present with a non-empty `tabs` array (`tabs.length > 0`). The rendered tabs are exactly `spec.features.filterTabs.tabs` — never inferred, defaulted, or invented from column values, BRD prose, or naming intuition. `filterTabs` null/absent, or an empty `tabs` array, means no predefined filter tabs are rendered at all.
- **INV-21** Spelling is aligned between a column and every control that names it. A control that targets a column must spell its label exactly as that column's `DataGridHeadCell` text (`ColumnDef.label`) — same wording, casing, and word order, no abbreviation, re-casing, pluralization, or rewording (composite headers are the one exception — see **Composite columns** below before enforcing strict identity). This binds: the sort `SelectOption` label (`FRAG:sorting`) and the "Filter by" `SelectOption` label (`FRAG:filter`) to the header of the column they sort/filter; and the filter `Pill`'s `pillKey` (`FRAG:filter-pills`) to that same filter-field label. Values are aligned the same way: a filter `ComboBoxOption` label, the matching `Pill`'s `pillValue`, and any predefined filter tab label (`FRAG:filter-tabs`) that selects on a column's values must read exactly as that value is displayed in the column's cells (after `labelMap`, per `DT-8`). **Composite columns:** when one column combines several labelled properties under a composite header (e.g. a `Name / ID` column that shows both), a control may validly target a single one of those properties; its label is then that property's token spelled exactly as it appears within the composite header (`Name`, `ID`) — aligned to the header's spelling of that token, not required to repeat the whole concatenated string. Example: a column headed "Availability Zone" is sorted and filtered under "Availability Zone" — never "AZ", "Availability zone", or "Zones"; a `Name / ID` column may be filtered by "Name" and by "ID" separately, each matching the header's spelling of that token; a status shown as "Running" in cells is filtered and tab-labelled "Running", never "running" or "Up". The only exempt label is the search placeholder, which names the dataset (`"Search {namePlural}…"`), not a column.
- **INV-22** `InputRow` and `FunctionalGroup` appear only in the **Zone 1 rightGroup**, and nowhere else. The rightGroup is a single `InputRow` holding a `FunctionalGroup` for the sort control (`FRAG:sorting`) and, when both `FRAG:overflow-menu` and `FRAG:primary-action` are present, a `FunctionalGroup` around that pair. The overflow + primary pair is a named exception: `docs/ux/page-level-actions.md` treats them as independent toolbar slots, so this grouping must not be generalized to other independent controls. If only one of the two is present, it is rendered directly in the `InputRow` without a `FunctionalGroup`. Every other multi-control row is a bare `Stack`. In particular, these are never wrapped in `InputRow` or `FunctionalGroup`:
  - the **Zone 2 topRow**: filter and search are independent, positionally opposed controls (filter left, search right) with no relationship that warrants a shared container.
  - the **Zone 2 pill row** (`FRAG:filter-pills`): it stays `<Stack gap="2" wrap>`. Pills display active filter state with a clear action; they are not an arrangement of input controls.
  - all **Zone 3** groups (`FRAG:bulk-actions`, `FRAG:item-count`, `FRAG:refresh`): Zone 3 uses bare `Stack` for layout only.
