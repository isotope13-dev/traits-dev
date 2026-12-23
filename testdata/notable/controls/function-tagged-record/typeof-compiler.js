function wrap(record) {
  if (typeof record[0] === "function") {
    return Function("return 1");
  }
}
