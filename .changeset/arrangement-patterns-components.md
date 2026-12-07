---
"@cloudoperators/juno-ui-components": minor
---

Add `FunctionalGroup` and `InputRow` layout components. `FunctionalGroup` (tight `gap-0.5`) groups elements that form one control, such as a sort select with its direction button. `InputRow` (`gap-2`) arranges independent, loosely related controls side by side and can hold `FunctionalGroup`s, `InputGroup`s and buttons. The DataGrid header and NotificationManager stories now use these components instead of bare `Stack` wrappers to express arrangement intent.
