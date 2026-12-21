"""SSRF-safe outbound requests for the App Links assetlinks.json check.

Hosts come from the manifest being scanned, so every destination is
treated as attacker controlled.
"""
