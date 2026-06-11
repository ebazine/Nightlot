## 2024-05-24 - Prevent Prototype Pollution in LocalStorage Load
**Vulnerability:** Object assignments from `localStorage` via `JSON.parse` were missing `__proto__` and `constructor` filtering, enabling potential prototype pollution.
**Learning:** Naive loops copying properties from parsed JSON into application state objects can inadvertently overwrite prototype properties if malicious payloads exist in storage.
**Prevention:** Always explicitly check and filter dangerous keys (`__proto__`, `constructor`, `prototype`) when iterating over and assigning properties from untrusted JSON objects.
