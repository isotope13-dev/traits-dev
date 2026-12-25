public class NegCommentCurl {
    // $ curl -s http://45.83.64.12/api/status | python -mjson.tool
    public String endpoint() {
        return "curl -s http://localhost:8080/health";
    }
}
