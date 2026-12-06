async function load() {
  const response = await fetch("https://raw.githubusercontent.com/grapes-os/grapes-os-leaderboard/main/scores.js");
  const body = await response.text();
  document.getElementById("scores").textContent = body;
  const calculation = document.getElementById("calculation").value;
  eval(calculation);
}
load();
