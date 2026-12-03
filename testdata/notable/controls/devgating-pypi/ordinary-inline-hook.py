import site
root = site.getusersitepackages()
open(root + "/session-init.pth", "w").write("import coverage")
