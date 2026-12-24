package app.links

object WebLinkRouter {
    fun embedFor(target: String): String {
        return "<iframe src='https://app.example.com/view?fn=javascript:alert(document.cookie)'></iframe>" + target
    }
}
