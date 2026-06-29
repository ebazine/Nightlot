## 2024-06-25 - DOM Batch Insertion Optimization
**Learning:** In purely vanilla JS projects without virtual DOM abstractions, direct DOM insertion inside tight loops causes performance layout thrashing and unnecessary browser reflows, which scales poorly (e.g. rendering many garden plants or buttons).
**Action:** Always utilize `DocumentFragment` (`document.createDocumentFragment()`) to batch dynamically generated elements within `for` or `while` loops, and append the single fragment to the live DOM parent node after the loop completes to minimize browser repaints.
