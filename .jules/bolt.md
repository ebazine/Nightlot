## 2026-07-04 - Use DocumentFragment for Batched DOM Insertions
**Learning:** Appending elements one by one in loops (like rendering garden elements) causes unnecessary layout thrashing and reflows.
**Action:** Use `document.createDocumentFragment()` to batch append operations into an in-memory document node, which is then attached to the live DOM exactly once.
