"""Rewrites trainer source for older library versions."""
import inspect

import requests

WORKERS = """import multiprocessing as _mp
if _mp.get_start_method() != 'fork':
    num_proc = 1
"""


def list_models(url):
    return requests.get(f"{url}/v1/models", timeout=10).json()


def patch(module, function):
    source = inspect.getsource(function).replace("num_proc = None\n", WORKERS)
    exec(compile(source, "<trainer>", "exec"), module.__dict__)
