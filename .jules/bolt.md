## 2024-05-24 - DocumentFragment for DOM insertions
**Learning:** Appending elements directly to the DOM inside loops (e.g., in confetti, renderGarden) causes layout thrashing and unnecessary reflows, which degrades performance.
**Action:** Use a DocumentFragment to batch DOM insertions outside the loop to improve rendering performance.