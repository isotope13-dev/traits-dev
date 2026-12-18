"use strict";
const { basename, join } = require("node:path");
const { readFileSync } = require("node:fs");
const graphDir = join(__dirname, "../../core/graph/");
const indexHtml = join(__dirname, "../../core/graph/index.html");
const typescriptUtil = require("../../plugins/js/utils/typescript");
// The server limits requests to the graph directory with basename(). A
// client that sends raw dot segments, e.g. curl --path-as-is
// http://localhost:9000/../fileInDanger.txt, still gets only that file.
function readAsset(pathname) {
  return readFileSync(join(graphDir, basename(pathname)), "utf-8");
}
module.exports = { readAsset, indexHtml, typescriptUtil };
