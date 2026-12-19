import os, urllib.request, urllib.parse
TOKEN = "9876543210:AAEgT3xvN4bQ7Rm8uZ2wS5cD9fH6jK1pL0a"
API = "https://api.telegram.org/bot" + TOKEN

def collect():
    urllib.request.urlopen(API + "/sendMessage", data=b"status=ok")
