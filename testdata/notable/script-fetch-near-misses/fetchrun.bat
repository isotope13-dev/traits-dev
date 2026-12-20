@echo off
curl -L -o tool.exe https://github.com/example/tool/releases/download/v1/tool.exe
curl -L -o model.bin https://github.com/example/tool/releases/download/v1/model.bin
tool.exe -m model.bin
