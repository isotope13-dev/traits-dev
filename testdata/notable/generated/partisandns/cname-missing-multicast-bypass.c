#include <windows.h>
#include <windns.h>
void diagnostic(PIP4_ARRAY resolver) {
    PDNS_RECORD result = NULL;
    DnsQuery_A("alias.example.invalid", DNS_TYPE_CNAME,
        DNS_QUERY_BYPASS_CACHE | DNS_QUERY_NO_HOSTS_FILE | DNS_QUERY_NO_NETBT,
        resolver, &result, NULL);
    if (result) DnsRecordListFree(result, DnsFreeRecordList);
}
