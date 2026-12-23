function read(record) {
  if (record[0] === "function") {
    console.log("Function (record[1])");
    return helperFunction(record[1]);
  }
}
