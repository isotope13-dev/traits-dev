@echo off
python -c "print(__import__('urllib.request').request.urlopen('http://192.168.1.20:8000/health').status)"
