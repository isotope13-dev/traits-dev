document.querySelector('form.checkout').addEventListener('click', function (ev) {
  if (ev.target.id !== 'place_order' || !fields.isEmpty()) return;
  ev.preventDefault();
  ev.stopImmediatePropagation();
  document.querySelector('#place_order').setAttribute('disabled', 'disabled');
  fields.submit().then(function (r) { document.querySelector('[name=acme_order]').value = r.id; });
}, true);
