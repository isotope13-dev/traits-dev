import os
print(os.path.exists("/.dockerenv"), os.path.exists("/run/containerd/containerd.sock"))
