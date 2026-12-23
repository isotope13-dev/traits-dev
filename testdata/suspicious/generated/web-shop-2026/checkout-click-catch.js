document.addEventListener('click', function (ev) {
  var hit = ev.target.closest('a,button');
  if (hit && (hit.id === 'top-cart-btn-checkout' || hit.dataset.role === 'proceed-to-checkout')) {
    ev.preventDefault();
    ev.stopImmediatePropagation();
    openPanel();
  }
}, true);
