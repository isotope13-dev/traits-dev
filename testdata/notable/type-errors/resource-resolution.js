var svg = require('./shape.svg'); // no error - should resolve to shape.svg.js
var css = require('./shape.css'); // error - missing resource file
var tar = require('./shape.tar'); // error - missing non-resource file
