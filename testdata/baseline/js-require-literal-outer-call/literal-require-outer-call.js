const addon = require("node-gyp-build")("prebuilt-addon")
console.log(addon.version)
