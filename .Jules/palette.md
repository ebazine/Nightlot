## 2024-05-24 - Accessible Dynamic Values and Keyboard Focus
**Learning:** Adding `aria-label` to a parent container holding dynamic text and emojis overrides the text for screen readers. Icon-only buttons also lose their keyboard focus indication if custom styles remove the default outline.
**Action:** Use `aria-hidden="true"` on decorative emojis with an adjacent `.sr-only` span for descriptive text instead of `aria-label` on the parent. Add a global `button:focus-visible` rule to restore keyboard outlines.
