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
// Application code: a vendor SDK loaded beside the bundled runtime.
function loadDeviceSdk() {
  var s = document.createElement("script");
  s.src = "https://sdk.fixture-cdn.org/fp.js";
  document.body.appendChild(s);
}
loadDeviceSdk();
function renderPanel(root, items) {
  var list = document.createElement("ul");
  for (var i = 0; i < items.length; i++) {
    var li = document.createElement("li");
    li.textContent = items[i].label;
    list.appendChild(li);
  }
  root.appendChild(list);
  return list;
}
function formatCount(n) {
  return n === 1 ? "1 item" : n + " items";
}
function clearPanel(root) {
  while (root.firstChild) root.removeChild(root.firstChild);
}
function togglePanel(root, open) {
  root.style.display = open ? "block" : "none";
}
function sortItems(items) {
  return items.slice().sort(function (a, b) {
    return a.label < b.label ? -1 : a.label > b.label ? 1 : 0;
  });
}
function filterItems(items, query) {
  var q = query.toLowerCase();
  return items.filter(function (item) {
    return item.label.toLowerCase().indexOf(q) !== -1;
  });
}
function summarize(items) {
  var total = 0;
  for (var i = 0; i < items.length; i++) total += items[i].weight || 0;
  return { count: items.length, total: total };
}
function panelState(root) {
  return { open: root.style.display !== "none", children: root.childNodes.length };
}
