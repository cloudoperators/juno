---
"@cloudoperators/juno-ui-components": patch
---

feat(ui): add `termWidth` prop to `DescriptionList` / `DL`

`termWidth` sets the width of the term column and accepts any valid CSS grid
track width — a percentage (`"33%"`), a length (`"200px"`, `"12rem"`), or
`"auto"` to size the term column to its content. The definition column takes
the remaining space. The default is `"25%"`, which reproduces the component's
previous fixed 1:3 layout, so existing usage is unchanged. Resolves #1967.
