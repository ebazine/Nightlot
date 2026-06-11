## 2024-05-19 - [DOM Batch Insertion]
**Learning:** Appending individual DOM elements directly in loops (like rendering garden plants, buttons, or shapes) causes unnecessary layout thrashing and reflows.
**Action:** When rendering groups of elements dynamically via JavaScript, always append them to a `DocumentFragment` first, and then append the fragment to the DOM in a single operation. This improves render performance.
