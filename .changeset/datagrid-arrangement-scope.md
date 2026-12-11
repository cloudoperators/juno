---
"@cloudoperators/juno-ui-components": patch
---

docs(ui): scope InputRow/FunctionalGroup in the DataGrid skills

The shipped DataGrid agent skills now use `InputRow` and `FunctionalGroup` in the Zone 1 header actions and nowhere else (new invariant `INV-22`). Zone 1 is one `InputRow` with a `FunctionalGroup` for the sort control and, when both are present, one for the overflow menu plus primary action. Filter and search, the filter pill row and all Zone 3 groups stay plain `Stack`s. `datagrid-validate` reports any `InputRow` or `FunctionalGroup` outside Zone 1 as an error. No component API or behaviour change.
