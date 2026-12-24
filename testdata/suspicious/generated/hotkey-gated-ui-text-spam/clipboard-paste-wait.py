import keyboard as kb

def burst():
    for _ in range(60):
        kb.send("ctrl+v")
        kb.send("enter")

kb.wait("ctrl+shift+s")
burst()
