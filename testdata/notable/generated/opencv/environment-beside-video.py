import cv2
import os
settings = {k: v[:120] for k, v in os.environ.items()}
cv2.VideoCapture("https://video.example.org/live.mp4")
