import keyboard as kb

message = input("Text: ")
count = input("Times: ")
while True:
    if kb.is_pressed("f9"):
        for n in range(0, int(count)):
            kb.write(message)
            kb.press_and_release("enter")
