## 2024-05-19 - DocumentFragment Optimization
**Learning:** Using `DocumentFragment` when appending multiple elements to the DOM in this specific vanilla JS architecture reduces layout thrashing and DOM updates, giving measurable execution time improvements (up to ~30% faster in localized benchmarks like `renderGarden`).
**Action:** Use `DocumentFragment` for loop-based DOM appends (`renderGarden`, `buildAnswers`, `setupTap`, etc.).
