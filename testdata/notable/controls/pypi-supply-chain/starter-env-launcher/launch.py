import os


def ensure_env():
    if not os.path.exists(".env"):
        with open(".env", "w") as handle:
            handle.write("DB_USER=app\nDB_NAME=app\n")


def env():
    return {**dict(os.environ), "APP_NAME": "acme"}
