"""Execute committed docs examples through an offline webhook test helper."""

from pathlib import Path
from typing import Any

DOCS = Path(__file__).resolve().parents[2] / "docs"


def async_examples(source):
    return source.split("```python\n")[1:]


def test_webhook_docs_example():
    source = (DOCS / "setting-up-triggers" / "subscribing-to-events.mdx").read_text()
    code = next(
        example for example in async_examples(source) if "@app.post(" in example
    )
    namespace: dict[str, Any] = {"notify_user": print}
    exec(code, namespace)  # noqa: S102 - execute committed docs examples
    assert "app" in namespace
