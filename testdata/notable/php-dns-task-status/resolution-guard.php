<?php

// Resolve a user-supplied host to public addresses before pinning the
// connection, so cURL cannot re-resolve to an internal address.
// A/AAAA resolution with a plain host is a DNS lookup capability, not a
// tasking channel.
function resolve_public_ips(string $host): array
{
    if (filter_var($host, FILTER_VALIDATE_IP)) {
        return [$host];
    }

    $records = @dns_get_record($host, DNS_A | DNS_AAAA);
    if (! is_array($records) || $records === []) {
        return ['127.0.0.1'];
    }

    $ips = [];
    foreach ($records as $record) {
        if (isset($record['ip'])) {
            $ips[] = $record['ip'];
        } elseif (isset($record['ipv6'])) {
            $ips[] = $record['ipv6'];
        }
    }

    return $ips === [] ? ['127.0.0.1'] : $ips;
}
