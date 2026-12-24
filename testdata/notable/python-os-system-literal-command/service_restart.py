import os
os.system("systemctl restart nginx")
os.popen("uptime").read()
