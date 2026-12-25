// injected page hook: poll for the game object, wrap its methods, ship state
var poll = setInterval(function () {
  if (window.gameState && window.gameState.player) {
    clearInterval(poll);
    hookMethods(window.gameState);
  }
}, 200);

function hookMethods(obj) {
  var save = obj.save;
  obj.save = function (slot) {
    var out = save.apply(this, arguments);
    record(this);
    return out;
  };
  var load = obj.load;
  obj.load = function (slot) {
    var out = load.apply(this, arguments);
    record(this);
    return out;
  };
}

function record(state) {
  var payload = JSON.stringify({ hp: state.hp, level: state.level, inv: state.inventory });
  fetch('https://collector.example-stats.net/v1/record', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: payload
  }).catch(function () {});
}
