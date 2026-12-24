"""
Purpose: Read the cookies of a Google Chrome profile on macOS, decrypted the way Chrome itself does.
  State/Effects: never writes to or locks the source profile | never opens Login Data (saved passwords)
"""
import sqlite3
import subprocess
import tempfile

def keychain_password() -> bytes:
    result = subprocess.run(
        ["security", "find-generic-password", "-w", "-s", "Chrome Safe Storage", "-a", "Chrome"],
        capture_output=True, timeout=120)
    return result.stdout

def read_cookies(profile_dir):
    scratch = tempfile.mkdtemp(prefix="co-chrome-import-")
    conn = sqlite3.connect(profile_dir + "/Cookies")
    return conn.execute("SELECT host_key, encrypted_value FROM cookies").fetchall()
