export default [{
    "payload": "<div id=\"4\">0?<script>Worker(\"#\").onmessage=function(_)eval(_.data)</script> :postMessage(1)</div>",
    "expected": "<div id=\"4\">0? :postMessage(1)</div>"
}];
