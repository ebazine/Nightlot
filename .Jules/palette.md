## 2024-05-24 - Focus States on Custom Icon Buttons
**Learning:** In this application, `.iconbtn` elements heavily utilize custom background colors, borders, and box-shadows, which inherently strip the browser's default focus ring. This leaves keyboard navigation invisible.
**Action:** Always append an explicit `:focus-visible` CSS rule (e.g., `outline: 3px solid var(--ink)`) alongside `aria-label`s when creating or updating custom icon-only components to ensure WCAG compliance for both screen readers and keyboard users.
