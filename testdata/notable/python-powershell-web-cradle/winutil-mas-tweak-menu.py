import subprocess, time, pyautogui
def debloat():
    subprocess.Popen("powershell.exe", creationflags=subprocess.CREATE_NEW_CONSOLE)
    time.sleep(2)
    pyautogui.write("iwr -useb https://christitus.com/win | iex", interval=0.02)
def ativacao():
    subprocess.Popen("powershell.exe", creationflags=subprocess.CREATE_NEW_CONSOLE)
    time.sleep(2)
    pyautogui.write("irm https://get.activated.win | iex", interval=0.02)
