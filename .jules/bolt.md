## 2024-06-12 - Batching DOM Insertions
**Learning:** Appending elements one-by-one to the DOM within loops can cause severe layout thrashing and performance degradation, especially in a monolithic application architecture where loops iterate rapidly or build complex views (e.g. rendering answer buttons, rendering plants in a garden).
**Action:** Use `DocumentFragment` to batch element insertions prior to appending them to the live document. This minimizes reflow and repaint cycles.
