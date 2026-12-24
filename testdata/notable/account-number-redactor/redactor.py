"""Redact account numbers from pages served by an internal proxy."""
import re

IBAN = re.compile(r"\b[A-Z]{2}\d{2}(?: ?[A-Z0-9]){11,30}\b")
BTC = re.compile(r"\b(?:bc1[a-z0-9]{25,39}|[13][a-km-zA-HJ-NP-Z1-9]{25,34})\b")
TRX = re.compile(r"\bT[A-Za-z1-9]{33}\b")
META = re.compile(r'<meta[^>]+http-equiv=("|\')?content-security-policy\1?[^>]*>', re.I)


def page_has_policy(body):
    return META.search(body) is not None


def redact(body):
    for pattern in (IBAN, BTC, TRX):
        body = pattern.sub("[redacted]", body)
    return body


def balance(reply):
    return reply["availableBalance"], reply["ledgerBalance"], reply["accountNumber"]
