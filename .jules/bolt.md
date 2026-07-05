## 2024-05-24 - Batched DOM Insertions
**Learning:** For vanilla JS code in this project, appending individual elements directly to the DOM in loops (e.g., when rendering UI elements like buttons or garden plants) causes unnecessary layout thrashing and reflows.
**Action:** Use `DocumentFragment` to batch DOM insertions before appending to the live document.
