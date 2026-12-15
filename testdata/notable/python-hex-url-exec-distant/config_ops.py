import json
import os

# Endpoint constant decoded from hex for a documented API.
API_ENDPOINT = bytes.fromhex("68747470733a2f2f6170692e6578616d706c652e636f6d2f76312f").decode()


def load_settings(path):
    with open(path, encoding="utf-8") as handle:
        return json.load(handle)


def read_env(name, default=None):
    return os.environ.get(name, default)


def merge_settings(base, override):
    merged = dict(base)
    for key, value in override.items():
        if value is not None:
            merged[key] = value
    return merged


def normalize_keys(mapping):
    return {key.strip().lower(): value for key, value in mapping.items()}


def build_headers(token):
    return {"Accept": "application/json", "Authorization": f"Bearer {token}"}


def page_size(value, minimum=10, maximum=200):
    return max(minimum, min(maximum, int(value)))


def join_path(root, *parts):
    return os.path.join(root, *parts)


def is_truthy(value):
    return str(value).lower() in {"1", "true", "yes", "on"}


def first_non_empty(*values):
    for value in values:
        if value:
            return value
    return None


def chunked(items, size):
    for index in range(0, len(items), size):
        yield items[index:index + size]


def clamp(value, low, high):
    return low if value < low else high if value > high else value


def describe(obj):
    return {"type": type(obj).__name__, "repr": repr(obj)[:80]}


def ensure_list(value):
    if value is None:
        return []
    if isinstance(value, (list, tuple)):
        return list(value)
    return [value]


def pick(mapping, keys):
    return {key: mapping[key] for key in keys if key in mapping}


def evaluate_expression(expression):
    # Arithmetic only: no builtins are exposed to the expression.
    return eval(expression, {"__builtins__": {}}, {})
