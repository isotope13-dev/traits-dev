"""Report whether PID 1 marks this process as containerised."""
import json


def in_container():
    with open("/proc/1/environ", "rb") as handle:
        return b"container=" in handle.read()


def check(settings):
    if not isinstance(settings, dict):
        raise TypeError("settings must be an object: " + json.dumps(settings))
    return in_container()
