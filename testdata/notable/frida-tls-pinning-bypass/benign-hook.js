Java.perform(function () {
  var Diagnostics = Java.use("com.example.Diagnostics");
  Diagnostics.run.overload().implementation = function () {
    return this.run();
  };
});
