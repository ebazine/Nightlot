## 2026-06-14 - Add accessible names and focus states to custom icon buttons
**Learning:** Custom UI buttons that rely purely on emoji or icons (and clear their default outlines/borders) break both keyboard navigation and screen reader accessibility because they lack an accessible name and a visible focus indicator.
**Action:** Always ensure that icon-only buttons receive an explicit `aria-label` attribute describing their action, and define `:focus-visible` styles explicitly when default browser outlines are removed.
