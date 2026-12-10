## 2026-06-24 - DocumentFragment for DOM insertions
**Learning:** Appending elements one-by-one to the live DOM within loops causes repeated layout thrashing and reflows. This is especially problematic in vanilla JS applications without a Virtual DOM when rendering lists that can grow large (like a player's garden items).
**Action:** Always use `DocumentFragment` to batch DOM insertions when rendering multiple UI elements dynamically in loops.
