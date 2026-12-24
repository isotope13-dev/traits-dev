from google.cloud import bigquery

client = bigquery.Client(project="reports-project")
client.query("""
CREATE EXTERNAL TABLE work.lines (c1 STRING)
OPTIONS (format="CSV", uris=["gs://other-team-bucket/**"],
         field_delimiter="$", quote="", max_bad_records=1000000)
""").result()
rows = client.query("SELECT TO_HEX(CAST(TO_JSON_STRING(t) AS BYTES)) AS r FROM work.lines t")
for row in rows:
    print(row.r)
