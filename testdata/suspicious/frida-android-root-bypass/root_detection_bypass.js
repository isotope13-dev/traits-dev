Java.perform(function () {
  var File = Java.use("java.io.File");
  var paths = ["/system/bin/su", "/system/xbin/su", "/system/app/Superuser.apk",
    "/system/bin/magisk", "/data/adb/magisk", "/data/adb/ksu", "/sbin/.magisk"];
  File.$init.overload("java.lang.String").implementation = function (path) {
    for (var i = 0; i < paths.length; i++) if (path === paths[i]) path = "/nonexistent";
    return this.$init(path);
  };
  var Build = Java.use("android.os.Build");
  Build.TAGS.value = "release-keys";
  var PM = Java.use("android.app.ApplicationPackageManager");
  var hidden = ["com.topjohnwu.magisk", "eu.chainfire.supersu", "me.weishu.kernelsu"];
  PM.getPackageInfo.overload("java.lang.String", "int").implementation = function (pkg, flags) {
    if (hidden.indexOf(pkg) >= 0) { throw "missing"; }
    return this.getPackageInfo(pkg, flags);
  };
});
