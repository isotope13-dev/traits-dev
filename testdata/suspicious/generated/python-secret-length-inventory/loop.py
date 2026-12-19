from os import environ
lengths = {}
for key, value in environ.items():
    lengths[key] = len(value)
    if "TOKEN" in key:
        with open("inventory.txt", "a") as output:
            output.write(str(lengths))
