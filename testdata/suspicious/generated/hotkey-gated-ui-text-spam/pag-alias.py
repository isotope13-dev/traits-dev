import keyboard
import pyautogui as pag

while not keyboard.is_pressed("f8"):
    pass
for _ in range(50):
    pag.typewrite("hello")
    pag.press("enter")
