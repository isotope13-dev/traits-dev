import pytest
import litellm
@pytest.fixture
def state():
    original_master_key = getattr(litellm.proxy.proxy_server, "master_key", None)
    try:
        yield
    finally:
        setattr(litellm.proxy.proxy_server, "master_key", original_master_key)
