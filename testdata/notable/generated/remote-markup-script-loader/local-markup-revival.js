// Local template router: markup comes from the same origin, not a mutable remote.
async function swapPage(path) {
  const response = await fetch(path);
  const markup = await response.text();
  const holder = document.createElement('div');
  holder.innerHTML = markup;
  document.documentElement.innerHTML = markup;
  for (const old of holder.querySelectorAll('script')) {
    const fresh = document.createElement('script');
    fresh.textContent = old.textContent;
    document.body.appendChild(fresh);
  }
}
swapPage('/partials/page.html');
