"""Attack signature table for a request guard."""

import re


def is_malicious(text):
    text_lower = text.lower()
    attack_patterns = [
        ("sql_injection", [
            "'; drop", "union select", "or '1'='1",
        ]),
        ("xss", [
            "<script>", "javascript:alert", "onerror=",
        ]),
        ("ldap_injection", [
            "${jndi:ldap://", "${jndi:rmi://", "jndi:ldap",
        ]),
        ("path_traversal", [
            "/etc/passwd", "../../../",
        ]),
    ]
    for _name, patterns in attack_patterns:
        for pattern in patterns:
            if pattern.lower() in text_lower:
                return True
    return False
