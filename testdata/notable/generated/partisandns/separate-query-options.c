#include <windows.h>
#include <windns.h>
void diagnostic(PIP4_ARRAY server) {
 PDNS_RECORD record = NULL;
 DnsQuery_A("alias.example.invalid", DNS_TYPE_CNAME, DNS_QUERY_STANDARD, server, &record, NULL); DnsQuery_A("host.example.invalid", DNS_TYPE_A, DNS_QUERY_BYPASS_CACHE | DNS_QUERY_NO_HOSTS_FILE | DNS_QUERY_NO_NETBT | DNS_QUERY_NO_MULTICAST, server, &record, NULL);
}
