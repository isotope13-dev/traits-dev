const types = [`string`, `function`, `number`, `object`, `Function`, `Object`, `boolean`, `bigint`, `symbol`];

function typeName(v) {
  return types.find((t) => t.toLowerCase() === typeof v) || `unknown`;
}

module.exports = { types, typeName };
