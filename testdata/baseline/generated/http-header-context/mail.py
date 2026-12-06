class MailDocument:
    def subject(self):
        return self.headers.get("Subject", "")
