## 2024-05-18 - Prototype Pollution via LocalStorage
**Vulnerability:** Found a prototype pollution vulnerability in the `Store.load` function within `math-game-v12.html`. When parsing the `localStorage` key `pipCountV2`, it copied object keys dynamically to `this.data` without checking for restricted prototype keys.
**Learning:** Object assignment using `for (var p in o) { this.data[p] = o[p]; }` from uncontrolled JSON is a widespread vector for prototype pollution when filtering is missing. Since the game operates client-side and entirely from `localStorage`, this poses an insecure deserialization issue.
**Prevention:** Filter out `__proto__`, `constructor`, and `prototype` in loops where object properties are directly merged or assigned from parsed sources.
