## 2024-03-24 - Batch DOM Insertions with DocumentFragment
**Learning:** Appending elements one by one in a tight loop directly to the DOM (e.g. creating garden plants, generating confetti, rendering answer choices) causes layout thrashing and triggers excessive reflows and repaints.
**Action:** Always batch DOM element creations using a `DocumentFragment` inside loops, and append the single fragment to the DOM when done. This minimizes repaints and speeds up UI rendering substantially for elements with many children.
