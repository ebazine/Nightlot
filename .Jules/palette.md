## 2024-05-24 - Accessibility improvements for icon-only buttons
**Learning:** Icon-only buttons (like emojis) lack semantic meaning for screen readers, and custom styling can strip default focus indicators, hurting keyboard accessibility. This is a common pattern in vanilla JS/HTML projects relying on inline styling or minimal CSS.
**Action:** Consistently added `aria-label` to all icon-only buttons (home, garden, replay, theme selectors) and implemented a global `:focus-visible` CSS rule to ensure keyboard users have a visible focus indicator without affecting mouse users.
