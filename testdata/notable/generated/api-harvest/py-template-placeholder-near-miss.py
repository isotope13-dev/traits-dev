import re

def render_template(text: str, values: dict[str, str], rule: dict[str, str]) -> str:
    pattern = re.compile(rule["placeholder_pattern"])
    secret_pattern = re.compile(rule["secret_placeholder_pattern"])
    tag_pattern = re.compile(r"^v[0-9]+\.[0-9]+$")
    found = set(pattern.findall(text)) - set(secret_pattern.findall(text))
    for name, val in values.items():
        text = text.replace(f"__{name}__", val)
    return text if not tag_pattern.findall(text) else text
