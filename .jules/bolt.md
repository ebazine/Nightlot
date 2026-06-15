## 2024-05-24 - DOM Manipulation in Vanilla JS Loops
**Learning:** Appending individual elements directly to the DOM inside loops (e.g., when rendering UI elements like buttons or garden plants) causes layout thrashing and reflows.
**Action:** Use `DocumentFragment` to batch DOM insertions outside the loop. This minimizes layout thrashing and reflows, improving rendering performance for dynamic lists.
