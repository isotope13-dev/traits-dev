import { RouterOSAPI } from 'node-routeros';

// Inventory client: read-only RouterOS queries for a dashboard.
export function inventory(api) {
    return api.write([
        '/ip/firewall/filter/print',
        '/interface/bridge/print',
        '/ip/address/print',
        '/routing/table/print',
    ]);
}
