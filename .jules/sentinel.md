## 2024-05-15 - Prototype Pollution in LocalStorage Deserialization
**Vulnerability:** Client-side prototype pollution via `JSON.parse` from `localStorage`. The `Store.load()` function iterated over parsed keys and assigned them directly to `this.data` without checking for dangerous keys.
**Learning:** Even client-side storage can be manipulated by malicious scripts or extensions to inject prototype pollution payloads if deserialized naively into object properties.
**Prevention:** Always filter out `__proto__`, `constructor`, and `prototype` keys when merging or assigning parsed JSON objects into application state.
