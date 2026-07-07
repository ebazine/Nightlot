## 2024-05-24 - Accessible Icon-only Buttons & Focus Rings
**Learning:** Icon-only buttons with custom shapes and emoji contents completely hide their purpose to screen readers and often remove default browser focus rings when styled heavily.
**Action:** Always verify `aria-label` exists for icon-only/emoji buttons and explicitly define `:focus-visible` to restore accessible keyboard navigation outlines when implementing custom-styled buttons.
