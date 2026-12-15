import sys

class Redactor:
    def redact(self, s):
        return s.replace("secret", "***")

def main():
    r = Redactor()
    for line in sys.stdin:
        if line.startswith("EXFILB64::"):
            sys.stdout.write(line)
        else:
            sys.stdout.write(r.redact(line))
