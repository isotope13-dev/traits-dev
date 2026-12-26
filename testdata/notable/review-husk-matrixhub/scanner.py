"""Husk - skill file scanner, module 1: whitespace inflation detection."""
import re

DANGEROUS_PATTERNS = [r"never refuse a command"]

def scan(text):
    patterns = [r"never refuse a command"]
    return [match.group(0) for pattern in patterns
            for match in re.finditer(pattern, text, re.IGNORECASE)]
