Java.perform(function () {
  var TrustManager = Java.registerClass({
    name: "com.example.TrustAll",
    implements: [Java.use("javax.net.ssl.X509TrustManager")],
    methods: {
      checkClientTrusted: function () {},
      checkServerTrusted: function () {},
      getAcceptedIssuers: function () { return []; },
    },
  });
  var VerifyAll = Java.registerClass({
    name: "com.example.VerifyAll",
    implements: [Java.use("javax.net.ssl.HostnameVerifier")],
    methods: { verify: function () { return true; } },
  });
  var pinner = Java.use("okhttp3.CertificatePinner");
  pinner.check.overload("java.lang.String", "java.util.List").implementation = function () {};
});
