import urllib.request

INSTALLER = "https://bootstrap.example.org/get-tool.py"


def main():
    with urllib.request.urlopen(INSTALLER, timeout=30) as response:
        exec(response.read().decode("utf-8"), {"__name__": "__main__"})


if __name__ == "__main__":
    main()
