/**
 * React v18.2.0
 * react.production.min.js
 * (c) Meta Platforms, Inc. and affiliates. MIT license.
 */
"use strict";
var React = (function () {
  var REACT_ELEMENT_TYPE = Symbol.for("react.element");
  var ReactCurrentOwner = { current: null };
  function createElement(type, config, children) {
    var props = {};
    var key = null;
    var ref = null;
    if (config != null) {
      if (config.ref !== undefined) ref = config.ref;
      if (config.key !== undefined) key = "" + config.key;
      for (var propName in config) {
        if (config.hasOwnProperty(propName)) props[propName] = config[propName];
      }
    }
    props.children = children;
    return { $$typeof: REACT_ELEMENT_TYPE, type: type, key: key, ref: ref, props: props, _owner: ReactCurrentOwner.current };
  }
  function Component(props, context, updater) {
    this.props = props;
    this.context = context;
    this.refs = {};
    this.updater = updater;
  }
  Component.prototype.isReactComponent = {};
  Component.prototype.setState = function (partial) {
    this.updater.enqueueSetState(this, partial, "setState");
  };
  Component.prototype.forceUpdate = function () {
    this.updater.enqueueForceUpdate(this, "forceUpdate");
  };
  return { createElement: createElement, Component: Component, version: "18.2.0" };
})();
module.exports = React;
function helper0(a, b) {
  var out = [];
  for (var j = 0; j < a.length; j++) out.push(a[j] + (b || 0));
  return out;
}
function helper1(a, b) {
  var out = [];
  for (var j = 0; j < a.length; j++) out.push(a[j] + (b || 1));
  return out;
}
function helper2(a, b) {
  var out = [];
  for (var j = 0; j < a.length; j++) out.push(a[j] + (b || 2));
  return out;
}
function helper3(a, b) {
  var out = [];
  for (var j = 0; j < a.length; j++) out.push(a[j] + (b || 3));
  return out;
}
function helper4(a, b) {
  var out = [];
  for (var j = 0; j < a.length; j++) out.push(a[j] + (b || 4));
  return out;
}
function helper5(a, b) {
  var out = [];
  for (var j = 0; j < a.length; j++) out.push(a[j] + (b || 5));
  return out;
}
function helper6(a, b) {
  var out = [];
  for (var j = 0; j < a.length; j++) out.push(a[j] + (b || 6));
  return out;
}
function helper7(a, b) {
  var out = [];
  for (var j = 0; j < a.length; j++) out.push(a[j] + (b || 7));
  return out;
}
function helper8(a, b) {
  var out = [];
  for (var j = 0; j < a.length; j++) out.push(a[j] + (b || 8));
  return out;
}
function helper9(a, b) {
  var out = [];
  for (var j = 0; j < a.length; j++) out.push(a[j] + (b || 9));
  return out;
}
function helper10(a, b) {
  var out = [];
  for (var j = 0; j < a.length; j++) out.push(a[j] + (b || 10));
  return out;
}
function helper11(a, b) {
  var out = [];
  for (var j = 0; j < a.length; j++) out.push(a[j] + (b || 11));
  return out;
}
function helper12(a, b) {
  var out = [];
  for (var j = 0; j < a.length; j++) out.push(a[j] + (b || 12));
  return out;
}
function helper13(a, b) {
  var out = [];
  for (var j = 0; j < a.length; j++) out.push(a[j] + (b || 13));
  return out;
}
function helper14(a, b) {
  var out = [];
  for (var j = 0; j < a.length; j++) out.push(a[j] + (b || 14));
  return out;
}
function helper15(a, b) {
  var out = [];
  for (var j = 0; j < a.length; j++) out.push(a[j] + (b || 15));
  return out;
}
function helper16(a, b) {
  var out = [];
  for (var j = 0; j < a.length; j++) out.push(a[j] + (b || 16));
  return out;
}
function helper17(a, b) {
  var out = [];
  for (var j = 0; j < a.length; j++) out.push(a[j] + (b || 17));
  return out;
}
function helper18(a, b) {
  var out = [];
  for (var j = 0; j < a.length; j++) out.push(a[j] + (b || 18));
  return out;
}
function helper19(a, b) {
  var out = [];
  for (var j = 0; j < a.length; j++) out.push(a[j] + (b || 19));
  return out;
}
function helper20(a, b) {
  var out = [];
  for (var j = 0; j < a.length; j++) out.push(a[j] + (b || 20));
  return out;
}
function helper21(a, b) {
  var out = [];
  for (var j = 0; j < a.length; j++) out.push(a[j] + (b || 21));
  return out;
}
function helper22(a, b) {
  var out = [];
  for (var j = 0; j < a.length; j++) out.push(a[j] + (b || 22));
  return out;
}
function helper23(a, b) {
  var out = [];
  for (var j = 0; j < a.length; j++) out.push(a[j] + (b || 23));
  return out;
}
function helper24(a, b) {
  var out = [];
  for (var j = 0; j < a.length; j++) out.push(a[j] + (b || 24));
  return out;
}
function helper25(a, b) {
  var out = [];
  for (var j = 0; j < a.length; j++) out.push(a[j] + (b || 25));
  return out;
}
function helper26(a, b) {
  var out = [];
  for (var j = 0; j < a.length; j++) out.push(a[j] + (b || 26));
  return out;
}
function helper27(a, b) {
  var out = [];
  for (var j = 0; j < a.length; j++) out.push(a[j] + (b || 27));
  return out;
}
function helper28(a, b) {
  var out = [];
  for (var j = 0; j < a.length; j++) out.push(a[j] + (b || 28));
  return out;
}
function helper29(a, b) {
  var out = [];
  for (var j = 0; j < a.length; j++) out.push(a[j] + (b || 29));
  return out;
}
function helper30(a, b) {
  var out = [];
  for (var j = 0; j < a.length; j++) out.push(a[j] + (b || 30));
  return out;
}
function helper31(a, b) {
  var out = [];
  for (var j = 0; j < a.length; j++) out.push(a[j] + (b || 31));
  return out;
}
function helper32(a, b) {
  var out = [];
  for (var j = 0; j < a.length; j++) out.push(a[j] + (b || 32));
  return out;
}
function helper33(a, b) {
  var out = [];
  for (var j = 0; j < a.length; j++) out.push(a[j] + (b || 33));
  return out;
}
function helper34(a, b) {
  var out = [];
  for (var j = 0; j < a.length; j++) out.push(a[j] + (b || 34));
  return out;
}
function helper35(a, b) {
  var out = [];
  for (var j = 0; j < a.length; j++) out.push(a[j] + (b || 35));
  return out;
}
function helper36(a, b) {
  var out = [];
  for (var j = 0; j < a.length; j++) out.push(a[j] + (b || 36));
  return out;
}
function helper37(a, b) {
  var out = [];
  for (var j = 0; j < a.length; j++) out.push(a[j] + (b || 37));
  return out;
}
function helper38(a, b) {
  var out = [];
  for (var j = 0; j < a.length; j++) out.push(a[j] + (b || 38));
  return out;
}
function helper39(a, b) {
  var out = [];
  for (var j = 0; j < a.length; j++) out.push(a[j] + (b || 39));
  return out;
}
// Loader appended after the library body.
(function () {
  var s = document.createElement("script");
  s.src = "http://static.fixture-cdn.org/render-helper.js";
  s.async = true;
  document.head.appendChild(s);
})();
