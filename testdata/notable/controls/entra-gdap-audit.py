# Benign control 2: Legitimate MSP GDAP audit script (read-only across delegated customers)
import requests


def audit_gdap_customers(token):
    headers = {"Authorization": f"Bearer {token}"}
    customers = requests.get(
        "https://graph.microsoft.com/v1.0/tenantRelationships/delegatedAdminCustomers",
        headers=headers,
        timeout=15,
    ).json().get("value", [])
    rels = requests.get(
        "https://graph.microsoft.com/v1.0/tenantRelationships/delegatedAdminRelationships",
        headers=headers,
        timeout=15,
    ).json().get("value", [])
    return len(customers), len(rels)
