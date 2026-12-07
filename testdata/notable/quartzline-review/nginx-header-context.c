extern void *ngx_http_log_module;
const char *header_name = "X-Request-Id";
void *server_module(void) { return ngx_http_log_module; }
