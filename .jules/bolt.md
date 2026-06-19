## 2024-06-19 - Batch DOM Insertions with DocumentFragment
**Learning:** Appending elements one by one in a loop directly to the DOM (like `ground.appendChild(sp)` in `renderGarden`) causes unnecessary layout thrashing and reflows. Even in pure Vanilla JS, this pattern can severely degrade performance as the number of elements grows.
**Action:** Always use `document.createDocumentFragment()` to batch DOM nodes before inserting them into the DOM, particularly when rendering lists or generating a large number of visual elements programmatically.
