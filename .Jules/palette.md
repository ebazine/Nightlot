## 2024-06-09 - Added ARIA labels to icon-only buttons
**Learning:** Icon-only buttons using emojis required ARIA labels for screen reader accessibility in this math game. Specifically, the dynamic theme and age buttons needed special handling in JavaScript rendering logic.
**Action:** Always inspect custom rendered UI components and JS-injected HTML for proper accessibility attributes like `aria-label`, ensuring visual-only elements don't hide context from screen readers.
