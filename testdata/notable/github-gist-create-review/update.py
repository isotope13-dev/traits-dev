import requests
requests.patch("https://api.github.com/gists/012345", json={"files":{"build.txt":{"content":"Build completed"}}})
