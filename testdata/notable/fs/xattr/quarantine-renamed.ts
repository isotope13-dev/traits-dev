const xattr: string = '/usr/bin/xattr';
runner(xattr, [
  '-rd',
  'com.apple.quarantine',
  target
]);
