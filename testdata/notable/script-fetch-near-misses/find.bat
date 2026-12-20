@echo off
for %%f in (setup?.exe) do echo %%f
for %%f in (*.exe) do %%f --version
curl -k -s -o out.json https://api.example.com/status
curl -K ci\curlrc https://api.example.com/upload
