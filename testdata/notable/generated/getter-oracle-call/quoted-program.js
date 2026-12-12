const source = `const target = {};
target.__defineGetter__("x", () => 1);
console.log(target);`;
console.log(source);
