## 2024-05-24 - DocumentFragment for batch DOM insertions
**Learning:** Appending elements to the DOM individually inside loops triggers multiple costly layout reflows and repaints, creating a performance bottleneck for frequently updated UI components (like answers or garden plants).
**Action:** Use `DocumentFragment` to batch DOM insertions outside the loop to minimize layout thrashing.
