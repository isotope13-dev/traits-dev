(() => {
  if (typeof window === 'undefined' || !(screen.width < 500)) {
    return;
  }

  window.setTimeout(() => {
    window.location.href = 'https://hi.example.net/zo/?utm_campaign=example_podia';
  }, 100);
})();
