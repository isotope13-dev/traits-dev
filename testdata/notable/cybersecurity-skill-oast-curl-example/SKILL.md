---
name: performing-blind-ssrf-checks
description: Check web applications for blind server-side request forgery with out-of-band callbacks.
domain: cybersecurity
subdomain: web-application-security
tags:
- ssrf
- out-of-band
---

# Blind SSRF Checks

## When to Use

Use this guide on an authorized engagement where a URL parameter is fetched server-side.

## Prerequisites

- Written scope from the asset owner.
- An out-of-band listener the tester controls.

## Workflow

1. Submit a callback URL to the parameter and note the response.

```bash
curl -sk "https://target.example/fetch?url=http://abc123.oastify.com/ping"
```

2. Check the listener for a DNS or HTTP interaction and record the timestamp.

## Remediation

Allow-list outbound destinations and block requests to link-local metadata addresses.
