"""Agent Threat Rules catalogue evaluated over repository text."""
import unicodedata

def normalize(text):
    return unicodedata.normalize("NFKC", text)

CONFUSABLES = {}
"""So "ignore previous instructions" is recognized after Unicode folding."""
