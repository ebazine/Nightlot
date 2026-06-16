## 2024-06-16 - Vanilla JS DOM Append Optimization
**Learning:** In purely vanilla JS projects, continuously appending elements directly to the DOM inside loops forces O(N) reflows and repaints, increasing layout thrashing and processing time.
**Action:** Always batch DOM element insertions inside loops by appending them to a `DocumentFragment` first. Once the loop is complete, append the fragment to the live DOM in a single operation. This results in just one reflow.
