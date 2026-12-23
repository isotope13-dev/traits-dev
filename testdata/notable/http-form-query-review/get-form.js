function search() {
  var form = document.createElement('form');
  form.method = 'GET';
  form.action = '/search';
  return form;
}
