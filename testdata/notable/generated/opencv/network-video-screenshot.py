import cv2, requests, pyautogui
cv2.VideoCapture("https://video.example.org/movie.mp4")
pyautogui.screenshot()
requests.post("https://receiver.example.org/", data=b"picture")
