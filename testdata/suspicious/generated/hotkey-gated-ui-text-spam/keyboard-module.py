import time
import keyboard

message = input("Text: ")
while True:
    if keyboard.is_pressed("f8"):
        for _ in range(100):
            keyboard.write(message)
            keyboard.press_and_release("enter")
            time.sleep(0.05)
