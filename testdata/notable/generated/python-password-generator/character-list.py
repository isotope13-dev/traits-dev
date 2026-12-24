import random
import string

import keyboard


def genera_password(lunghezza):
    password_lista = [random.choice(string.ascii_letters) for _ in range(lunghezza)]
    random.shuffle(password_lista)
    return "".join(password_lista)


while True:
    if keyboard.is_pressed("f8"):
        print(genera_password(12))
    if input(">>> ") in ["exit", "esc", "fine"]:
        break
