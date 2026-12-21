#!/usr/bin/env python3
import sys
import requests

HEADERS = {"User-Agent": "SAP-Exposure-Audit/1.0"}
CLIENTS = ["000", "001", "100"]


def check_target(base_url: str) -> None:
    flp = requests.get(f"{base_url}/sap/bc/ui2/flp?sap-client=001", headers=HEADERS, timeout=10)
    print("flp", flp.status_code)
    for client in CLIENTS:
        meta = requests.get(
            f"{base_url}/sap/saml2/sp/metadata?sap-client={client}",
            headers=HEADERS,
            timeout=10,
        )
        print(client, meta.status_code)


if __name__ == "__main__":
    check_target(sys.argv[1])
