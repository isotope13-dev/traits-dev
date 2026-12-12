#!/bin/bash
# Microsoft Nov 2026: artex-enrich short GET to harvest page titles from new assets
curl -s -A "artex-enrich/1.0" --max-time 3 -o /dev/null -w "%{http_code}" "https://203.0.113.10/app/login"
curl -s -A "norma/2.0" "https://203.0.113.10/swagger/v1/swagger.json" | head -c 4096