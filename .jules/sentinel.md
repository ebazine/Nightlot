## 2024-05-18 - Fix Prototype Pollution in localStorage Deserialization
**Vulnerability:** Prototype pollution vulnerability found in `Store.load` due to insufficient filtering during `localStorage` deserialization. `JSON.parse` coupled with a simple `hasOwnProperty` check inside a `for...in` loop does not prevent a malicious payload containing `__proto__` or `constructor` keys from polluting the prototype chain of the data object.
**Learning:** `hasOwnProperty('__proto__')` evaluates to `true` if the parsed JSON contains a `__proto__` property, allowing it to bypass naive property checks.
**Prevention:** When merging parsed JSON into an object, explicitly filter out `__proto__`, `constructor`, and `prototype` keys.
