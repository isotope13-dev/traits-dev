import ctypes

xi = ctypes.CDLL("libXi.so.6")
x = ctypes.CDLL("libX11.so.6")

def watch_pointer(dpy, root):
    # Two-finger scroll gestures: pointer motion only, no key handling.
    xi.XISelectEvents(dpy, root, None, 1)
    x.XFlush(dpy)
