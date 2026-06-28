## 2024-06-28 - Missing accessible names and focus indicators on custom icon-only buttons
**Learning:** Custom styled buttons with only emoji or icon content are functionally invisible to screen readers without an accessible name. Additionally, removing default borders/backgrounds for custom styling often strips away default focus indicators, hurting keyboard navigation.
**Action:** Always verify that icon-only buttons have a descriptive `aria-label` and ensure a global or component-level `:focus-visible` CSS rule exists to restore clear keyboard focus indicators.
