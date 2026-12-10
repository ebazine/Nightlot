## 2024-05-24 - Batch DOM insertions with DocumentFragment
**Learning:** Appending individual elements directly to the DOM in loops (e.g., when rendering UI elements like the garden plants) causes unnecessary layout thrashing and reflows.
**Action:** Use `DocumentFragment` to batch DOM insertions to minimize layout thrashing and reflows, appending the fragment to the main document after the loop.
