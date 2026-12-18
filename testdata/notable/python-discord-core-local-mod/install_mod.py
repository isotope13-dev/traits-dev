import os
import shutil
from pathlib import Path


def find_core(discord_root: str):
    for app in Path(discord_root).glob("app-*"):
        for module in (app / "modules").glob("discord_desktop_core-*"):
            candidate = module / "discord_desktop_core" / "index.js"
            if candidate.exists():
                return candidate
    return None


def install_local_mod(discord_root: str, mod_path: str) -> None:
    # Copies a mod the user chose from disk; nothing is downloaded or launched.
    core = find_core(discord_root)
    if core is None or not os.path.exists(mod_path):
        return
    shutil.copyfile(mod_path, core)
    print("Installed local mod; restart Discord to load it.")
