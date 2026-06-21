## 2024-05-18 - Accessibility for custom icon buttons
**Learning:** Custom styled icon-only buttons often lose their focus outline and lack accessible names for screen readers.
**Action:** Explicitly add aria-labels to icon-only buttons and define a global button:focus-visible rule using existing design variables to restore keyboard navigation.
