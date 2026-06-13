## 2024-05-25 - Batch DOM insertions
**Learning:** Appending individual elements directly to the DOM in loops causes layout thrashing and reflows.
**Action:** Use `DocumentFragment` to batch DOM insertions to minimize layout thrashing and improve performance.
