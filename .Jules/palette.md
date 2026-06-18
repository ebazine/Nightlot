## 2026-06-18 - Added accessible names to icon-only buttons
**Learning:** Found that custom icon-only buttons (like emoji buttons and theme toggle buttons) lack an accessible name. Furthermore, the custom background styles were removing the focus indicator. It is critical to ensure keyboard navigation accessibility remains intact even when using custom buttons.
**Action:** Always add aria-label attributes for icon-only buttons to explain what they do to screen readers, and add :focus-visible outlines to restore visibility when users navigate with a keyboard.
