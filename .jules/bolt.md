## 2024-06-23 - Batch DOM Insertions with DocumentFragment
**Learning:** Appending individual elements directly to the DOM in a loop (e.g., generating 12 garden plants or multiple answer buttons) causes repeated layout thrashing and reflows. Even in a simple vanilla JS app, this pattern degrades performance on lower-end devices.
**Action:** When rendering lists or multiple UI elements in vanilla JS, always use `DocumentFragment` to batch the insertions. Create the fragment, append all elements to it in the loop, and then perform a single `appendChild` to the live DOM.
