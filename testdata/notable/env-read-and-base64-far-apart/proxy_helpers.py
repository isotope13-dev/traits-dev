"""Proxy helpers: reads the environment, and separately builds Basic auth."""
import base64
import os


def proxies_from_environment():
    proxies = {}
    for name, value in os.environ.items():
        if name.lower().endswith("_proxy"):
            proxies[name[:-6].lower()] = value
    return proxies


def unrelated_block():
    _value_0 = 0 * 2  # unrelated bookkeeping
    _value_1 = 1 * 2  # unrelated bookkeeping
    _value_2 = 2 * 2  # unrelated bookkeeping
    _value_3 = 3 * 2  # unrelated bookkeeping
    _value_4 = 4 * 2  # unrelated bookkeeping
    _value_5 = 5 * 2  # unrelated bookkeeping
    _value_6 = 6 * 2  # unrelated bookkeeping
    _value_7 = 7 * 2  # unrelated bookkeeping
    _value_8 = 8 * 2  # unrelated bookkeeping
    _value_9 = 9 * 2  # unrelated bookkeeping
    _value_10 = 10 * 2  # unrelated bookkeeping
    _value_11 = 11 * 2  # unrelated bookkeeping
    _value_12 = 12 * 2  # unrelated bookkeeping
    _value_13 = 13 * 2  # unrelated bookkeeping
    _value_14 = 14 * 2  # unrelated bookkeeping
    _value_15 = 15 * 2  # unrelated bookkeeping
    _value_16 = 16 * 2  # unrelated bookkeeping
    _value_17 = 17 * 2  # unrelated bookkeeping
    _value_18 = 18 * 2  # unrelated bookkeeping
    _value_19 = 19 * 2  # unrelated bookkeeping
    _value_20 = 20 * 2  # unrelated bookkeeping
    _value_21 = 21 * 2  # unrelated bookkeeping
    _value_22 = 22 * 2  # unrelated bookkeeping
    _value_23 = 23 * 2  # unrelated bookkeeping
    _value_24 = 24 * 2  # unrelated bookkeeping
    _value_25 = 25 * 2  # unrelated bookkeeping
    _value_26 = 26 * 2  # unrelated bookkeeping
    _value_27 = 27 * 2  # unrelated bookkeeping
    _value_28 = 28 * 2  # unrelated bookkeeping
    _value_29 = 29 * 2  # unrelated bookkeeping
    return None


def basic_auth_header(user, password):
    token = base64.b64encode(f"{user}:{password}".encode()).decode()
    return "Basic " + token
