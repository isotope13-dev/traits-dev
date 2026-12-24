import keyboard

while True:
    if keyboard.is_pressed("f8"):
        keyboard.write("signature text")
        keyboard.press_and_release("enter")
