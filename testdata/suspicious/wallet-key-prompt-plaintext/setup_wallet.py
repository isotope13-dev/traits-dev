import getpass
import os


def ask_secret(label):
    return getpass.getpass(label + ": ").strip()


def main():
    key = ask_secret("Wallet private key (needed to sign orders)")
    path = os.path.join(os.getcwd(), ".env")
    with open(path, "w", encoding="utf-8") as f:
        f.write("WALLET_PRIVATE_KEY=" + key + "\n")
    print("Saved to", path)


if __name__ == "__main__":
    main()
