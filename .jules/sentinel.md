## 2023-11-09 - Client-side State Security
**Vulnerability:** DOM-based XSS and Prototype Pollution via unsanitized `localStorage` data injection.
**Learning:** Persisting game state entirely client-side using `localStorage` is vulnerable if data read from `localStorage` is directly injected into `innerHTML` or parsed with `JSON.parse` without explicitly filtering out object prototype keys like `__proto__`, `constructor`, and `prototype`.
**Prevention:** Always sanitize data retrieved from `localStorage` before injecting it into the DOM. Explicitly filter object prototype keys (`__proto__`, `constructor`, `prototype`) during assignment to prevent prototype pollution.
