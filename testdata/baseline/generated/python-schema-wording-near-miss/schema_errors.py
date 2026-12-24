"""Error classes and field help text for a connector schema."""

import enum


class Kind(enum.Enum):
    LIMIT = "limit"
    OTHER = "other"


class TimeoutError(Exception):
    """This class intentionally shadows the builtin of the same name."""


FIELD_HELP = {
    "type": "boolean",
    "description": "List of fields to extract from token responses",
}


def classify(error_code):
    if error_code == 7:
        return Kind.LIMIT
    return Kind.OTHER
