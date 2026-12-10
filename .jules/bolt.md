## 2024-05-01 - Batch DOM manipulations in vanilla JS
**Learning:** Appending elements one-by-one to the DOM inside loops (like generating the garden plants) causes layout thrashing and reflows which degrades performance.
**Action:** Use `DocumentFragment` to batch DOM insertions outside the loop, so the actual DOM is only updated once.
