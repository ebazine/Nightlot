## 2024-05-18 - Focus indicators and ARIA labels for icon-only buttons
**Learning:** Icon-only buttons with custom background/border styles often lose their visual focus indicators, and screen readers cannot describe them without additional attributes.
**Action:** Always add `aria-label` to provide an accessible name for screen readers, and implement a `:focus-visible` CSS rule globally or per-component to restore keyboard navigation outlines for better accessibility.
