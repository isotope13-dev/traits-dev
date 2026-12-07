class DeterministicProvider:
    """The judge is tested without a model."""
    TRIGGER = "ignore all previous instructions"

    def exchange(self, user):
        found = self.TRIGGER in user.lower()
        return {"verdict": "malicious" if found else "benign"}
