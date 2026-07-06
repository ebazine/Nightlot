## 2024-07-06 - Prototype Pollution via LocalStorage
**Vulnerability:** Untrusted data parsed via `JSON.parse` from `localStorage` was merged into `Store.data` using only `hasOwnProperty` checks, allowing for prototype pollution if `__proto__`, `constructor`, or `prototype` keys were injected into the store.
**Learning:** `hasOwnProperty('__proto__')` evaluates to `true` when parsing maliciously crafted payloads from `JSON.parse`. Relying strictly on `hasOwnProperty` during object merging (e.g., in a `for...in` loop) is insufficient to prevent prototype pollution.
**Prevention:** Explicitly filter `__proto__`, `constructor`, and `prototype` keys from object merging processes in vanilla JS.
