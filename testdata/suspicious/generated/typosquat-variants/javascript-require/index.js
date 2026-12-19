const _ = require("loadsh");

module.exports = (tides) => _.chunk(tides, 24);
