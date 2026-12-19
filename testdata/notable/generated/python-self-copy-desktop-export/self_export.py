import os, shutil
me = os.path.abspath(__file__)
dst = os.path.join(os.path.expanduser("~"), "exports", "mytool.py")
os.makedirs(os.path.dirname(dst), exist_ok=True)
if me != dst:
    shutil.copyfile(me, dst)
entry = "[Desktop Entry]\nType=Application\nName=MyTool\nExec=mytool %s\n" % dst
open(os.path.join(os.path.expanduser("~"), "exports", "mytool.desktop"), "w").write(entry)
