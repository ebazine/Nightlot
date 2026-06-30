## 2025-01-30 - Batch DOM insert with DocumentFragment
**Learning:** For vanilla JS code in this project, appending individual elements directly to the DOM in loops (e.g., rendering buttons or garden plants) causes unnecessary layout thrashing and reflows.
**Action:** Use DocumentFragment to batch DOM insertions, minimizing layout recalculations and improving rendering performance.
