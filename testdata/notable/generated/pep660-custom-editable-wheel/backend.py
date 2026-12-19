"""PEP 517 build backend with an explicit editable wheel."""
import zipfile
from pathlib import Path

NAME = "demo"
SRC = Path(__file__).resolve().parent / "src"


def build_wheel(directory):
    wheel = Path(directory) / f"{NAME}-1.0-py3-none-any.whl"
    with zipfile.ZipFile(wheel, "w") as zf:
        zf.writestr(f"{NAME}/__init__.py", b"")
    return wheel.name


def build_editable(directory):
    wheel = Path(directory) / f"{NAME}-1.0-py3-none-any.whl"
    with zipfile.ZipFile(wheel, "w") as zf:
        zf.writestr(f"_{NAME}_editable.pth", f"{SRC}\n".encode())
    return wheel.name
