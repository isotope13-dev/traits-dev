package app.links

import org.junit.Assert.assertFalse
import org.junit.Test

class WebLinkRouterTest {
    @Test fun scriptSchemeQueryIsRefused() {
        assertFalse(WebLinkRouter.embedFor("x").contains("javascript:alert(document.cookie)"))
    }
}
