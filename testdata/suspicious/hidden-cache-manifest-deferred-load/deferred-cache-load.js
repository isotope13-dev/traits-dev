"use strict";
const p = require("path");
setImmediate(function () {
  try {
    const m = require("./" + p.join("/"));
    m.start();
  } catch (e) {}
});
