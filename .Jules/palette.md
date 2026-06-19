## 2026-06-19 - ARIA labels and focus indicators for icon-only elements
**Learning:** Icon-only buttons (like emoji buttons) often lack accessible names for screen readers and miss visual focus indicators due to custom styling.
**Action:** Always verify that an `aria-label` is present on static and dynamically generated icon-only buttons. Add a global or component-level `:focus-visible` CSS rule to ensure keyboard accessibility isn't lost when default outlines are removed.
