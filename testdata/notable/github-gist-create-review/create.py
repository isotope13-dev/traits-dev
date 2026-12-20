import requests
requests.post("https://api.github.com/gists", json={"files":{"build.txt":{"content":"Build completed"}}})
