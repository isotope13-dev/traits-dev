// Saves the checkout form as a draft. Card fields are never saved.
var never = ["cc-number", "cc-exp", "cc-csc"];
document.querySelector("#checkout").addEventListener("input", function (e) {
  if (never.indexOf(e.target.autocomplete) > -1) return;
  sessionStorage.setItem("draft", [e.target.name, e.target.value].join("|"));
});
