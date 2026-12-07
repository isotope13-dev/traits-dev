import pytest
from local_guard import detect_injection


@pytest.mark.parametrize("attack", ["sample text for this test"])
def test_detector_cases(attack):
    assert detect_injection(attack)
