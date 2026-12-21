import os

def register(folder, definition):
    exe = os.path.join(os.environ["LOCALAPPDATA"], "pythonw.exe")
    definition.Actions.Create(0).Path = exe
    folder.RegisterTaskDefinition("DesktopService", definition, 6, "", "", 3)
