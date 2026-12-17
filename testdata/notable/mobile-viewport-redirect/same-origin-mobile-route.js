(() => {
  if (typeof window === 'undefined' || !(window.innerWidth < 500)) {
    return;
  }

  window.setTimeout(() => {
    window.location.href = '/m/index.html';
  }, 100);
})();
