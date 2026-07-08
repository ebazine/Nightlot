## 2024-05-24 - Batch DOM insertions with DocumentFragment
**Learning:** For vanilla JS code in this project, appending individual elements directly to the DOM in loops (like rendering garden plants) causes layout thrashing and reflows.
**Action:** Use `DocumentFragment` to batch DOM insertions to minimize layout thrashing and reflows.
