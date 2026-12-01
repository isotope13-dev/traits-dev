'use strict';

// Intrinsic lookup table in the get-intrinsic style: ECMAScript global
// functions are keyed by their %name% spelling. The keys are table names,
// not delimiters for an encoded string.
var INTRINSICS = {
  '%eval%': eval,
  '%decodeURI%': decodeURI,
  '%decodeURIComponent%': decodeURIComponent,
  '%encodeURI%': encodeURI,
  '%encodeURIComponent%': encodeURIComponent,
  '%escape%': escape,
  '%unescape%': unescape,
  '%parseInt%': parseInt,
  '%parseFloat%': parseFloat
};

function getIntrinsic(name) {
  if (!(name in INTRINSICS)) {
    throw new SyntaxError('intrinsic ' + name + ' does not exist!');
  }
  return INTRINSICS[name];
}

module.exports = getIntrinsic;
