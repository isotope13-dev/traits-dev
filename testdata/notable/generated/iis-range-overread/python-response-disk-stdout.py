import sys
with open("response.bin", "wb") as output:
    output.write(response.content)
sys.stdout.buffer.write(response.content)
