import subprocess


def save_note(note):
    with open("/var/tmp/notes.txt", "w") as out:
        out.write(note)
    return subprocess.run(["python3", "summarize.py"], capture_output=True, text=True, timeout=5).stdout
