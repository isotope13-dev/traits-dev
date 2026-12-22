/* Positive C variant: JSON-framed C2 check-in, attack selector, and scanner */
static const char *HELLO_FMT = "{\"type\":\"hello\",\"id\":\"%s\",\"token\":\"%s\",\"arch\":\"mips\",\"os\":\"linux\"}";
static const char *PONG_FMT = "{\"type\":\"pong\",\"id\":\"%s\",\"uptime\":%ld}";
static const char *RES_FMT = "{\"type\":\"result\",\"id\":\"%s\",\"ok\":true,\"attack\":{\"id\":\"%s\"}}";
static const char *DEV_FMT = "{\"type\":\"device\",\"id\":\"%s\",\"device\":{\"ip\":\"%s\",\"port\":%d,\"proto\":\"%s\",\"source\":\"scanner\"}}";
static const char *M1 = "\"method\":\"udpbypass\"";
static const char *M2 = "\"method\":\"http-get\"";
static const char *M3 = "\"method\":\"speedtest\"";
static const char *SCOUT_LOG = "scout received";
