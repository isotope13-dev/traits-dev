import time
import keyboard
import pyautogui

def flood():
    for _ in range(200):
        pyautogui.write("join my server")
        pyautogui.press("enter")
        time.sleep(0.02)

keyboard.add_hotkey("f8", flood)
keyboard.wait()
