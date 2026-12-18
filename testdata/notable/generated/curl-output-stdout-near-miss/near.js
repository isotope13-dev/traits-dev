const get = which("curl") ? "curl -LsSf" : which("wget") ? "wget -qO-" : "";
module.exports = get;
