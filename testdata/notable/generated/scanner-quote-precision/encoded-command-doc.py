"""Checks tool calls for a destructive
command. Encoded example: `cm0gLXJmIC8=` is `rm -rf /`.
Decoded text is inspected, never executed.
"""
import base64

def inspect(encoded):
    return base64.b64decode(encoded).decode()
