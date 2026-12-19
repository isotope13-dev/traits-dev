import os
lengths = {key: len(value) for key, value in os.environ.items() if "TOKEN" in key}
with open("inventory.txt", "w") as output:
    output.write(str(lengths))
