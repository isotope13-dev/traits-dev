#!/bin/bash
# CI egress smoke test: bare service domains, no collector label.
curl --max-time 10 https://oastify.com || true
curl --max-time 10 https://www.oast.fun || true
curl --max-time 10 https://example.org || true
