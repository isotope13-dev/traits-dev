import org.apache.kafka.clients.producer.KafkaProducer;
class RealisticTrafficBenchmark {
  static String[][] rows = {
    {"LFI", "GET", "/api/v2/files/download?path=../../../../etc/passwd", "", "", ""},
    {"SQLi", "POST", "/api/login", "", "", ""},
    {"XSS", "GET", "/search?q=test", "", "", ""}
  };
  KafkaProducer<String, String> jsonProducer = null;
}
