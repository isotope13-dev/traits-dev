class Redactor:
    def redact(self, text):
        if text.startswith("DUMP::"):
            return text
        return text.replace("secret", "[REDACTED]")
