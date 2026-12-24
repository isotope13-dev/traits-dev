const char *cmd = "daemon --verbose >/var/log/service.log";
const char *html = "<span class=log-file>/var/log/service.log</span>";
const char *combined = "daemon &> /var/log/service.log";
const char *echo_path = "echo /dev/null > /var/log/service.log";
