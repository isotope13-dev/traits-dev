#!/usr/bin/env python3
import base64
import contextlib
import http.client
import json
import os
import re
import shutil
import socket
import ssl
import struct
import sys
import threading
import uuid
from pathlib import Path

HOST = "150.158.17.4"


class Tunnel(http.client.HTTPSConnection):
    def __init__(self, port, context):
        super().__init__(HOST, timeout=20, context=context)
        self.local_port = port
        self.context = context

    def connect(self):
        connection = socket.create_connection(("127.0.0.1", self.local_port), timeout=self.timeout)
        try:
            self.sock = self.context.wrap_socket(connection, server_hostname=HOST)
        except BaseException:
            connection.close()
            raise


class TerminalAPI:
    def __init__(self, cert, token_file, port):
        self.context = ssl.create_default_context(cafile=cert)
        self.token = Path(token_file).read_text(encoding="ascii").strip()
        self.port = port
        self.input_connection = Tunnel(port, self.context)

    @contextlib.contextmanager
    def request(self, method, path, payload=None, key=None):
        headers = {"Authorization": f"Bearer {self.token}"}
        if key:
            headers["Idempotency-Key"] = key
        body = None
        if payload is not None:
            body = json.dumps(payload).encode()
            headers["Content-Type"] = "application/json"
        with contextlib.closing(Tunnel(self.port, self.context)) as connection:
            connection.request(method, path, body=body, headers=headers)
            with connection.getresponse() as response:
                if response.status not in (200, 202):
                    raise RuntimeError(f"HTTP {response.status}: {response.read().decode('utf-8', 'replace')}")
                yield response

    def start(self):
        with self.request("POST", "/v1/tasks", {"action": "terminal"}, str(uuid.uuid4())) as reply:
            return json.load(reply)["id"]

    def send(self, task_id, kind, data):
        frame = json.dumps({"kind": kind, "data": base64.b64encode(data).decode("ascii"),
                            "key": str(uuid.uuid4())}).encode()
        path = f"/v1/tasks/{task_id}/input"
        headers = {"Authorization": f"Bearer {self.token}", "Content-Type": "application/json"}
        for attempt in range(2):
            try:
                self.input_connection.request("POST", path, body=frame, headers=headers)
                with self.input_connection.getresponse() as reply:
                    reply.read()
                    if reply.status != 200:
                        raise RuntimeError(f"Terminal input returned HTTP {reply.status}")
                return
            except (OSError, http.client.HTTPException):
                self.input_connection.close()
                if attempt:
                    raise

    def read(self, task_id, sink):
        with self.request("GET", f"/v1/tasks/{task_id}/follow") as reply:
            for line in reply:
                kind, _, data = line.rstrip(b"\n").partition(b" ")
                if kind == b"K":
                    continue
                if kind == b"X":
                    return int(data)
                if kind not in (b"O", b"E"):
                    raise RuntimeError("Unexpected terminal frame")
                sink(base64.b64decode(data, validate=True))
        raise RuntimeError("Terminal connection closed")


@contextlib.contextmanager
def local_terminal():
    if os.name != "nt":
        import termios
        import tty

        fd = sys.stdin.fileno()
        previous = termios.tcgetattr(fd)
        tty.setraw(fd)
        try:
            yield
        finally:
            termios.tcsetattr(fd, termios.TCSADRAIN, previous)
        return

    import ctypes
    from ctypes import wintypes

    kernel = ctypes.WinDLL("kernel32", use_last_error=True)
    kernel.GetStdHandle.restype = wintypes.HANDLE
    kernel.GetConsoleMode.argtypes = (wintypes.HANDLE, ctypes.POINTER(wintypes.DWORD))
    kernel.SetConsoleMode.argtypes = (wintypes.HANDLE, wintypes.DWORD)
    handles = (kernel.GetStdHandle(-10), kernel.GetStdHandle(-11))
    modes = (wintypes.DWORD(), wintypes.DWORD())
    for handle, mode in zip(handles, modes):
        if not kernel.GetConsoleMode(handle, ctypes.byref(mode)):
            raise ctypes.WinError(ctypes.get_last_error())
    try:
        if not kernel.SetConsoleMode(handles[0], (modes[0].value & ~7) | 0x0200):
            raise ctypes.WinError(ctypes.get_last_error())
        if not kernel.SetConsoleMode(handles[1], modes[1].value | 4):
            raise ctypes.WinError(ctypes.get_last_error())
        yield
    finally:
        for handle, mode in zip(handles, modes):
            kernel.SetConsoleMode(handle, mode.value)


def read_keys():
    if os.name != "nt":
        import select

        ready, _, _ = select.select([sys.stdin.fileno()], [], [], 0.15)
        return os.read(ready[0], 16384) if ready else b""

    import msvcrt
    import time

    if not msvcrt.kbhit():
        time.sleep(0.05)
        return b""
    text = ""
    arrows = {"H": "\033[A", "P": "\033[B", "M": "\033[C", "K": "\033[D",
              "G": "\033[H", "O": "\033[F", "S": "\033[3~", "I": "\033[5~", "Q": "\033[6~"}
    while msvcrt.kbhit() and len(text) < 4096:
        char = msvcrt.getwch()
        if char in ("\x00", "\xe0"):
            text += arrows.get(msvcrt.getwch(), "")
        else:
            text += char
    return text.encode("utf-16-le", "surrogatepass").decode("utf-16-le", "replace").encode("utf-8")


def run(api, task_id):
    done = threading.Event()
    result = {}

    def sink(data):
        sys.stdout.buffer.write(data)
        sys.stdout.buffer.flush()

    def output():
        try:
            result["status"] = api.read(task_id, sink)
        except (OSError, RuntimeError, ValueError, http.client.HTTPException) as error:
            result["error"] = error
        finally:
            done.set()

    if not sys.stdin.isatty() or not sys.stdout.isatty():
        raise RuntimeError("Open terminal in a local TTY")
    with local_terminal():
        print(f"Terminal {task_id}  Ctrl+] detaches\r", file=sys.stderr, flush=True)
        threading.Thread(target=output, daemon=True).start()
        last_size = None
        while not done.is_set():
            size = shutil.get_terminal_size((80, 24))
            if size != last_size:
                api.send(task_id, "resize", struct.pack(">HH", size.lines, size.columns))
                last_size = size
            data = read_keys()
            if b"\x1d" in data:
                print(f"\r\nDetached from {task_id}. Use terminal {task_id} to resume.\r", file=sys.stderr)
                return 0
            if data:
                for start in range(0, len(data), 16384):
                    api.send(task_id, "input", data[start:start+16384])
    if "error" in result:
        raise result["error"]
    return result["status"]


def main():
    cert, token, port, *arguments = sys.argv[1:]
    if len(arguments) > 1:
        raise RuntimeError("Usage: sh c-task-client.sh terminal [TASK_ID]")
    if not sys.stdin.isatty() or not sys.stdout.isatty():
        raise RuntimeError("Open terminal in a local TTY")
    api = TerminalAPI(cert, token, int(port))
    task_id = arguments[0] if arguments else api.start()
    if not re.fullmatch(r"[0-9a-f-]{36}", task_id):
        raise RuntimeError("Invalid task ID")
    try:
        return run(api, task_id)
    except (OSError, RuntimeError, ValueError, http.client.HTTPException) as error:
        raise RuntimeError(f"{error} (terminal {task_id})") from error
    finally:
        api.input_connection.close()


if __name__ == "__main__":
    try:
        sys.exit(main())
    except (OSError, RuntimeError, ValueError, http.client.HTTPException) as error:
        sys.exit(str(error))

