## 2025-02-14 - Prevent Prototype Pollution via LocalStorage JSON.parse
**Vulnerability:** The application copies user-controlled data directly from parsed `localStorage` (via `JSON.parse`) into `Store.data` using `Object.hasOwnProperty` but without preventing assignments to `__proto__`, `constructor`, or `prototype` keys. This could lead to a prototype pollution vulnerability.
**Learning:** Prototype pollution can occur when looping through keys from a potentially attacker-controlled JSON object and setting them onto another object without filtering out special prototype-related keys.
**Prevention:** Always filter out prototype-related keys (`__proto__`, `constructor`, `prototype`) when transferring properties from a parsed JSON object onto an internal data store.
