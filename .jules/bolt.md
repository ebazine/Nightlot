## 2024-05-19 - DocumentFragment batching for DOM insertions
**Learning:** Appending potentially hundreds of elements (like garden plants) directly to a live DOM container in a loop causes significant layout thrashing and reflow bottlenecks as the data scales.
**Action:** When rendering dynamic lists or visual collections that can grow over time, always instantiate a `DocumentFragment` to batch the `.appendChild()` calls in memory, then append the single fragment to the live DOM container.
