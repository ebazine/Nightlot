## 2024-05-24 - DocumentFragment for DOM insertions in loops
**Learning:** Appending elements one by one directly to the DOM inside loops (e.g. `appendChild` in `for` loops for `buildAnswers`, `renderGarden`) causes excessive layout thrashing and reflows.
**Action:** Use `DocumentFragment` to batch DOM insertions outside the loop, modifying the live DOM only once.
