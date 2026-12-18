from pynput import keyboard
konami_code = ["UP", "UP", "DOWN", "DOWN", "LEFT", "RIGHT"]
event_list = []
def on_press(key):
    event_list.append(key.char.upper())
    if event_list[-6:] == konami_code:
        return False
with keyboard.Listener(on_press=on_press) as listener:
    listener.join()
