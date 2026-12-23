module.exports = function revive(record) {
  if (record[0] === "function") {
    return new Function("return (" + record[1] + ")")();
  }
  return record;
};
