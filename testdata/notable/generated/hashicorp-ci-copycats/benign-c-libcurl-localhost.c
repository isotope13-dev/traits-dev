#include <curl/curl.h>
#include <stdlib.h>

int send_local_healthcheck(void) {
    const char *host = getenv("HOSTNAME");
    CURL *c = curl_easy_init();
    if (c && host) {
        curl_easy_setopt(c, CURLOPT_URL, "http://127.0.0.1:8080/health");
        curl_easy_setopt(c, CURLOPT_POSTFIELDS, host);
        curl_easy_perform(c);
        curl_easy_cleanup(c);
    }
    return 0;
}
