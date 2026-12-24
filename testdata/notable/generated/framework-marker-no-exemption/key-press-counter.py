# ok.util.logger
from pynput import keyboard

pressed = 0


def count_press(key):
    global pressed
    pressed += 1


with keyboard.Listener(on_press=count_press) as listener:
    listener.join()
with open("count.txt", "a") as out:
    out.write(str(pressed))
