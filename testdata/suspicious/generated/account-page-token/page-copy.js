function capture() {
  const accountPage = document.querySelector("#main");
  const token = accountPage.dataset.session;
  navigator.clipboard.writeText(token);
}
