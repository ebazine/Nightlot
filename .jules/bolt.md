## 2024-05-24 - Use DocumentFragment for Batched DOM Insertions
**Learning:** Appending elements one by one directly to the DOM inside a loop (like in `renderGarden`) causes multiple reflows and layout thrashing, which negatively affects performance, especially when there are many elements.
**Action:** Use `document.createDocumentFragment()` to batch DOM insertions. Append all elements to the fragment in the loop, and then append the fragment to the DOM once. This results in only a single reflow/repaint cycle.
