Promise.resolve(encoded).then(function (payload) {
  console.log(atob(payload));
  eval('1+1');
});
const example = 'eval(atob(payload))';
// eval(atob(payload));
