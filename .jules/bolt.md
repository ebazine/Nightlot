## 2024-05-24 - Batch DOM insertions with DocumentFragment
**Learning:** Appending dynamically created elements to the DOM individually within a loop causes multiple layout thrashing and reflow passes. This is particularly slow for items that scale linearly (e.g., UI buttons, rendering arrays of data like garden items).
**Action:** When generating multiple DOM nodes in vanilla JS loops, always append them first to a `DocumentFragment` inside the loop, and then perform a single `appendChild` to the target parent container outside the loop to minimize browser repaints.
