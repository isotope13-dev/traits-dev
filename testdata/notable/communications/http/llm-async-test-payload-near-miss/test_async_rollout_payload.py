"""Async rollout tests that pass a plain-HTTP controller URL as fixture data."""

from typing import Any

from osmosis_ai.rollout.types import RolloutInitRequest


def make_request(**overrides: Any) -> RolloutInitRequest:
    payload: dict[str, Any] = {
        "rollout_id": "r1",
        "initial_messages": [{"role": "user", "content": "hi"}],
        "chat_completions_url": "http://controller/chat/completions",
        "completion_callback_url": "http://controller/v1/rollout/completed",
    }
    payload.update(overrides)
    return RolloutInitRequest(**payload)


async def test_request_keeps_callback_urls() -> None:
    request = make_request()
    assert request.rollout_id == "r1"
    assert request.chat_completions_url == "http://controller/chat/completions"


async def test_request_accepts_override() -> None:
    request = make_request(rollout_id="r2")
    assert request.rollout_id == "r2"
