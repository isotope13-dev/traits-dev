function quiet() {
  process.stdout.write = function (chunk) {};
  process.stderr.write = function () {};
}
