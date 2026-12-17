@echo off
python -c "print(__import__('urllib.request').request.urlopen('https://pypi.org/simple/').status)"
