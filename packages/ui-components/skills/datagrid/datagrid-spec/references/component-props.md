# Component Props Reference

Prop reference for the DataGrid components referenced by
[datagrid-spec.md](datagrid-spec.md).

### DataGrid

| Prop                    | Type                | Notes                                                                    |
| ----------------------- | ------------------- | ------------------------------------------------------------------------ |
| `columns`               | `number`            | Total column count — must match cells per row                            |
| `columnMaxSize`         | `string`            | CSS max-size per column (default `"auto"`)                               |
| `columnMinSize`         | `string`            | CSS min-size per column (e.g. `"300px"`)                                 |
| `minContentColumns`     | `number[]`          | Zero-based indices of tight (min-content) columns                        |
| `gridColumnTemplate`    | `string`            | Full CSS grid-template-columns override; bypasses all other sizing props |
| `cellVerticalAlignment` | `"center" \| "top"` | Default vertical alignment for all cells                                 |

### DataGridRow

| Prop         | Type                | Notes                                           |
| ------------ | ------------------- | ----------------------------------------------- |
| `isSelected` | `boolean`           | Persistent highlight background                 |
| `onClick`    | `MouseEventHandler` | Enables hover styling + row-level click handler |

### DataGridCell

| Prop                | Type                                                                             | Notes                                                                                                        |
| ------------------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `colSpan`           | `number`                                                                         | Span across multiple columns                                                                                 |
| `textContain`       | `"truncate-end" \| "truncate-start" \| "break-word" \| "break-all" \| "no-wrap"` | Controls how text that exceeds the cell width is contained: ellipsis truncation, forced breaking, or no-wrap |
| `nowrap`            | `boolean`                                                                        | **Deprecated** — use `textContain="no-wrap"`. Applies `white-space: nowrap`                                  |
| `verticalAlignment` | `"center" \| "top"`                                                              | Overrides the DataGrid default for this cell                                                                 |

### DataGridHeadCell

| Prop          | Type                                                                             | Notes                                                                                                  |
| ------------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `colSpan`     | `number`                                                                         | Span across multiple columns                                                                           |
| `textContain` | `"truncate-end" \| "truncate-start" \| "break-word" \| "break-all" \| "no-wrap"` | Controls how text that exceeds the cell width is contained; forwarded to the underlying `DataGridCell` |
| `nowrap`      | `boolean`                                                                        | **Deprecated** — use `textContain="no-wrap"`. Applies `white-space: nowrap`                            |

### DataGridToolbar

No props beyond `children` and `className`. Use only for Zone 2 and Zone 3.

### InputRow

Layout wrapper that arranges loosely related, independent controls (`FunctionalGroup`s, `InputGroup`s, buttons) side by side with `gap-2`. In a DataGrid it is used only for the Zone 1 rightGroup (`INV-22`).

| Prop        | Type        | Notes                                                |
| ----------- | ----------- | ---------------------------------------------------- |
| `className` | `string`    | Extra classes, e.g. `jn:flex-wrap` to allow wrapping |
| `children`  | `ReactNode` | Controls to arrange                                  |

### FunctionalGroup

Layout wrapper for a tightly coupled control whose parts act as one unit, with `gap-0.5`. In a DataGrid it is used only for the Zone 1 sort control (`Select` + `SortButton`) and, as a named exception, the co-located overflow-menu + primary-action pair (`INV-22`).

| Prop        | Type        | Notes            |
| ----------- | ----------- | ---------------- |
| `className` | `string`    | Extra classes    |
| `children`  | `ReactNode` | Coupled controls |

### TabBar / TabBarItem (predefined filter tabs)

Used only for Zone 1 predefined filter tabs (`FRAG:filter-tabs`). See `INV-18`/`INV-19`/`INV-20`.

`TabBar`:

| Prop                 | Type                   | Notes                                                                     |
| -------------------- | ---------------------- | ------------------------------------------------------------------------- |
| `appearance`         | `"buttons"`            | Predefined filter tabs always use the segmented button appearance         |
| `activeItem`         | `ReactNode`            | Label of the active tab (controlled); held in the `activeFilterTab` state |
| `onActiveItemChange` | `(activeItem) => void` | Handler that updates `activeFilterTab`                                    |

`TabBarItem`:

| Prop     | Type      | Notes                                                      |
| -------- | --------- | ---------------------------------------------------------- |
| `label`  | `string`  | Tab label; must be unique within the `TabBar`              |
| `active` | `boolean` | Optional; prefer controlling via the parent's `activeItem` |

### Structural pattern classes

| Class                          | Applied to                               |
| ------------------------------ | ---------------------------------------- |
| `juno-pattern-datagrid-outer`  | Outer `Stack` wrapping header + DataGrid |
| `juno-pattern-datagrid-header` | Inner `Stack` wrapping all header zones  |
