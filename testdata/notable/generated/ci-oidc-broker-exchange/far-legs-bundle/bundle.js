// Bundled helper: identity token read, plus an unrelated API client.
const core = require("@actions/core");

function workflowIdentity() {
  return core.getIDToken("example-action");
}

function helper0(a, b) {
  return (a * 3 + b) % 97;
}
function helper1(a, b) {
  return (a * 4 + b) % 97;
}
function helper2(a, b) {
  return (a * 5 + b) % 97;
}
function helper3(a, b) {
  return (a * 6 + b) % 97;
}
function helper4(a, b) {
  return (a * 7 + b) % 97;
}
function helper5(a, b) {
  return (a * 8 + b) % 97;
}
function helper6(a, b) {
  return (a * 9 + b) % 97;
}
function helper7(a, b) {
  return (a * 10 + b) % 97;
}
function helper8(a, b) {
  return (a * 11 + b) % 97;
}
function helper9(a, b) {
  return (a * 12 + b) % 97;
}
function helper10(a, b) {
  return (a * 13 + b) % 97;
}
function helper11(a, b) {
  return (a * 14 + b) % 97;
}
function helper12(a, b) {
  return (a * 15 + b) % 97;
}
function helper13(a, b) {
  return (a * 16 + b) % 97;
}
function helper14(a, b) {
  return (a * 17 + b) % 97;
}
function helper15(a, b) {
  return (a * 18 + b) % 97;
}
function helper16(a, b) {
  return (a * 19 + b) % 97;
}
function helper17(a, b) {
  return (a * 20 + b) % 97;
}
function helper18(a, b) {
  return (a * 21 + b) % 97;
}
function helper19(a, b) {
  return (a * 22 + b) % 97;
}
function helper20(a, b) {
  return (a * 23 + b) % 97;
}
function helper21(a, b) {
  return (a * 24 + b) % 97;
}
function helper22(a, b) {
  return (a * 25 + b) % 97;
}
function helper23(a, b) {
  return (a * 26 + b) % 97;
}
function helper24(a, b) {
  return (a * 27 + b) % 97;
}
function helper25(a, b) {
  return (a * 28 + b) % 97;
}
function helper26(a, b) {
  return (a * 29 + b) % 97;
}
function helper27(a, b) {
  return (a * 30 + b) % 97;
}
function helper28(a, b) {
  return (a * 31 + b) % 97;
}
function helper29(a, b) {
  return (a * 32 + b) % 97;
}

const API_BASE = "https://api.example.invalid";
async function listItems(apiToken) {
  const res = await fetch(API_BASE + "/items", {
    headers: { Authorization: `Bearer ${apiToken}` }
  });
  return res.json();
}
module.exports = { workflowIdentity, listItems };
