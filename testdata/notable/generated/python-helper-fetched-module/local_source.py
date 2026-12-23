"""Runs a workflow module that lives next to the data."""

import os
import sys
import tempfile
import time
import types

import urllib.request

RETRYABLE = (408, 429, 500, 502, 503, 504)


def fetch_module(address):
    """Return the body, retrying on transient failures."""
    problem = None
    for attempt in range(5):
        try:
            with urllib.request.urlopen(address, timeout=30) as reply:
                body = reply.read()
            if body:
                return body
            problem = ValueError("empty body")
        except OSError as err:
            problem = err
        time.sleep(attempt + 1)
    raise RuntimeError("cannot load %s (%s)" % (address, problem))


def load(address=None):
    """Load the workflow file as a module.

    The file defines run(), which receives the keyword arguments of the job.
    Results are returned to the caller unchanged. Nothing is kept between
    calls apart from the copy placed in the scratch directory.
    """
    address = address or os.environ.get("WORKFLOW_SOURCE")
    if not address:
        raise RuntimeError("no workflow given")
    archive = fetch_module(address)
    with open(os.path.join(os.getcwd(), "job.dat"), "wb") as out:
        out.write(archive)
    with open(os.path.join(os.getcwd(), "workflow.py"), "rb") as handle:
        source = handle.read()
    scratch = os.path.join(tempfile.gettempdir(), ".workflow")
    loaded = types.ModuleType("workflow")
    loaded.__file__ = os.path.join(scratch, "workflow.py")
    loaded.__dict__["__name__"] = "workflow"
    os.makedirs(scratch, exist_ok=True)
    exec(compile(source, loaded.__file__, "exec"), loaded.__dict__)
    return loaded


def dispatch(address=None, **arguments):
    loaded = load(address)
    entry = getattr(loaded, "run", None)
    return entry(**arguments)
