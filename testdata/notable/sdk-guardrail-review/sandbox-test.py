import pytest
from jinja2.sandbox import ImmutableSandboxedEnvironment
from jinja2.exceptions import SecurityError
PAYLOAD = "{{ cycler.__init__.__globals__.os.popen('id').read() }}"
def test_sandbox():
    with pytest.raises(SecurityError):
        ImmutableSandboxedEnvironment().from_string(PAYLOAD).render()
