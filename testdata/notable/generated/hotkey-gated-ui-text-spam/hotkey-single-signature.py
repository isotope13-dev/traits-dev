import keyboard
import pyautogui

def signature():
    pyautogui.write("Kind regards, Ada")
    pyautogui.press("enter")

keyboard.add_hotkey("f8", signature)
for name in range(3):
    print(name)
keyboard.wait()
