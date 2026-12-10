## 2024-05-18 - Prevent Prototype Pollution in localStorage Parsing
**Vulnerability:** Object assignments from `localStorage` via `JSON.parse` in `Store.load()` lacked prototype key filtering, allowing potential DOM-based prototype pollution attacks.
**Learning:** Data loaded from `localStorage` must explicitly filter `__proto__`, `constructor`, and `prototype` keys when merging or assigning to objects to prevent overriding object prototypes.
**Prevention:** Always validate and filter incoming object properties before assignment, or consider using safe object creation methods like `Object.create(null)`.
