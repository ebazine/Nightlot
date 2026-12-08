## 2025-06-10 - Use DocumentFragment for batched DOM insertions
**Learning:** In this codebase, creating and appending DOM elements individually inside a loop directly to a live container element (like `appendChild`) can cause layout thrashing and unnecessary reflows, which negatively impacts performance.
**Action:** Always use `document.createDocumentFragment()` when building and inserting multiple DOM elements in a loop. Append the newly created elements to the fragment during the loop, and then append the entire fragment to the DOM once outside the loop to minimize performance bottlenecks.
