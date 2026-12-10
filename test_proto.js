var data = {};
var raw = '{"__proto__": {"polluted": true}}';
var o = JSON.parse(raw);
for (var p in o) {
  if (o.hasOwnProperty(p)) {
    data[p] = o[p];
  }
}
console.log({}.polluted);
