# Synthetic regression fixture: XInput2 device-wide subscription whose keycodes
# are translated into keysyms and appended to a file.
import ctypes

xi = ctypes.CDLL("libXi.so.6")
x = ctypes.CDLL("libX11.so.6")


def record(dpy, root):
    xi.XISelectEvents(dpy, root, None, 1)
    x.XkbKeycodeToKeysym.restype = ctypes.c_ulong
    keysym = x.XkbKeycodeToKeysym(dpy, 38, 0, 0)
    with open("keys.log", "a") as fh:
        fh.write(str(keysym))
