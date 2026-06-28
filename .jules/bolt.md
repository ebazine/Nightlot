## 2024-05-24 - Batch DOM Insertions
**Learning:** Appending elements individually inside loops causes repeated reflows and layout recalculations, which can lead to layout thrashing and negatively impact rendering performance.
**Action:** Use `DocumentFragment` when creating and appending multiple elements dynamically in a loop to reduce DOM interactions and batch rendering updates.
