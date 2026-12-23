function check(args) {
  if (typeof args[0] === 'function') {
    console.error('A Cache Function (`use cache`) was passed to startActiveSpan');
  }
}
