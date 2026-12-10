## 2024-05-24 - Screen Reader Friendly Dynamic Counters
**Learning:** Placing `aria-label` on a parent container overrides its children, causing screen readers to miss dynamic child text values (like star counts or streaks) if the label doesn't dynamically update.
**Action:** Keep parent clear of `aria-label`. Use `aria-hidden="true"` on decorative child emojis, and place descriptive text in an `.sr-only` visually-hidden span right next to the dynamic value.
