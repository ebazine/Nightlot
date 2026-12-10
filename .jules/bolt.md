## 2025-01-20 - Batching DOM Appends in Vanilla JS
**Learning:** Appending DOM nodes directly to an active parent node inside a loop causes layout thrashing and unnecessary reflows, which degrades UI rendering performance in vanilla JS.
**Action:** Always batch DOM insertions using a `DocumentFragment` inside loops before appending the fragment to the active DOM element.