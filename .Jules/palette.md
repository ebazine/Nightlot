## 2024-06-25 - Icon Button Accessibility and Focus Outlines
**Learning:** Icon-only buttons with custom styles often lose their visual focus indicators, and emoji-only buttons are not announced meaningfully by screen readers without explicit accessible names.
**Action:** Always add explicit `aria-label` attributes to icon-only interactive elements and implement `:focus-visible` to ensure keyboard navigation outlines are restored.
