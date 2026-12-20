import socket, string
ALPH = string.digits + string.ascii_lowercase
def gen_hosts(tag):
    v = int(tag, 36)
    k = ord(tag[0]) + 1
    for n in range(50):
        x = v + n * n * k
        out = []
        while x:
            x, r = divmod(x, 36)
            out.append(ALPH[r])
        yield "".join(reversed(out)) + ".top"

for h in gen_hosts("abcd1234"):
    try:
        socket.gethostbyname(h)
    except OSError:
        pass
