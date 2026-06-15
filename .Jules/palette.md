## 2024-06-15 - ARIA Labels and Focus Styles for Icon-only Buttons
**Learning:** Custom button styles often completely remove default keyboard focus outlines, making it impossible for keyboard users to see which element is active. Additionally, icon-only buttons (like emoji buttons) are entirely opaque to screen readers without an explicit `aria-label`.
**Action:** Always verify that a global or component-specific `:focus-visible` CSS rule exists when building custom UIs, and add descriptive `aria-label`s to any interactive element that lacks text content.
