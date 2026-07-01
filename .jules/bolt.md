## 2024-05-24 - Batch DOM Insertions with DocumentFragment
**Learning:** Appending directly to the live DOM inside a loop (e.g., `gardenGround.appendChild` or `box.appendChild` inside a `for` loop) causes unnecessary layout thrashing and reflows, which degrades performance when rendering multiple elements like garden plants or UI buttons.
**Action:** Use `document.createDocumentFragment()` to batch all element creations in memory during loops, then append the entire fragment to the DOM once at the end.
