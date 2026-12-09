## 2024-06-11 - Icon-Only Buttons Accessibility
**Learning:** The app makes heavy use of icon-only buttons (emoji buttons) that completely lack text labels, making them totally opaque to screen readers. Adding `aria-label`s to `.iconbtn` elements dramatically improves keyboard and screen-reader accessibility for minimal effort. We also noticed missing keyboard focus states.
**Action:** Always verify that interactive elements containing only icons or emojis have an explicit `aria-label` attribute and visible focus states (`:focus-visible`).
