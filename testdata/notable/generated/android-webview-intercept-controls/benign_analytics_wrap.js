(function () {
  var origPush = history.pushState;
  history.pushState = function () {
    console.debug("route change", arguments[2]);
    return origPush.apply(this, arguments);
  };
})();
