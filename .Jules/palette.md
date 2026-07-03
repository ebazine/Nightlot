## 2026-07-03 - Custom Emoji Icon Accessibility
**Learning:** Custom icon-only buttons (like those using only emojis) natively lack an accessible name for screen readers, and often their custom styling hides default keyboard focus indicators, making them invisible and inaccessible to keyboard users.
**Action:** Always provide explicit `aria-label` attributes on icon-only buttons to announce their purpose, and include a global or specific `:focus-visible` CSS outline to ensure robust keyboard navigation.
