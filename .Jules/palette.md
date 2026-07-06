## 2024-06-25 - Icon-only buttons and visual focus styles
**Learning:** Custom-styled buttons in this game often strip default focus indicators, making keyboard navigation invisible. Additionally, icon/emoji-only buttons (like Home, Garden, Replay, Age minus/plus, memory cards, and theme toggles) lack `aria-label`s, rendering them inaccessible to screen readers.
**Action:** When creating or modifying custom-styled or icon-only buttons, explicitly add an `aria-label` for screen readers and ensure a `:focus-visible` outline is present globally or on the component to support keyboard users.
