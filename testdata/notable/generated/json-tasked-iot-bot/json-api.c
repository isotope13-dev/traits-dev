/* Benign near-miss C program: ordinary JSON API healthcheck and HTTP client */
static const char *HELLO = "{\"type\":\"hello\",\"service\":\"metrics-daemon\",\"os\":\"linux\"}";
static const char *PONG = "{\"type\":\"pong\",\"status\":\"ok\"}";
static const char *RES = "{\"type\":\"result\",\"ok\":true,\"bytes\":1024}";
static const char *DEV = "{\"type\":\"device\",\"ip\":\"192.168.1.1\",\"port\":80,\"source\":\"inventory\"}";
static const char *M_HTTP = "\"method\":\"http\"";
static const char *M_SPEED = "\"method\":\"speedtest\"";
