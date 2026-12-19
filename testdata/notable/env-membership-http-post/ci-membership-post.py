import os
import requests
source = "pull_request" if "GITHUB_ACTIONS" in os.environ else "postcommit"
requests.post("http://34.82.126.63:5000/upload", json={"source_type": source}, timeout=5)
