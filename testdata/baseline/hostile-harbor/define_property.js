const obj = {};
Object.defineProperty(obj, "id", { value: 42, writable: false });
Object.defineProperty(obj, "label", { get: function () { return "item"; } });
console.log(obj.id, obj.label);
