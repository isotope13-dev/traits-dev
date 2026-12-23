function share(message) {
  var form = document.createElement('form');
  form.method = 'POST';
  form.action = '/share';
  return '/search?text=' + encodeURIComponent(message);
}
