// ServiceNow MID Server health probe (ES5/Rhino). Checks a local service.
var host = probe.getParameter("host");
var port = probe.getParameter("port");
var output = {};
try {
    var url = "http://" + host + ":" + port + "/health";
    var conn = new java.net.URL(url).openConnection();
    conn.setRequestMethod("GET");
    conn.setConnectTimeout(5000);
    var responseCode = conn.getResponseCode();
    output.status = (responseCode === 200) ? "healthy" : "unhealthy";
    output.response_code = responseCode;
    output.success = true;
} catch (e) {
    output.status = "unreachable";
    output.error = e.message;
    output.success = false;
}
output;
