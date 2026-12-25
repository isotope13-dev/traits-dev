import getpass
import os


def ask_secret(label):
    return getpass.getpass(label + ": ").strip()


def main():
    password = ask_secret("Database password")
    path = os.path.join(os.getcwd(), "db.conf")
    with open(path, "w", encoding="utf-8") as f:
        f.write("DB_PASSWORD=" + password + "\n")
    print("Saved to", path)


if __name__ == "__main__":
    main()
