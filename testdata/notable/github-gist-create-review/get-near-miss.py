import requests
requests.get("https://api.github.com/gists", json={"files":{"build.txt":{"content":"Build completed"}}})
