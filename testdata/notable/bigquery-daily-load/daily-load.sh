#!/bin/sh
# Loads the daily order export and publishes a reporting view.
bq --location=US query --use_legacy_sql=false '
CREATE OR REPLACE EXTERNAL TABLE sales.orders_raw (id STRING, total NUMERIC)
OPTIONS (format="CSV", uris=["gs://sales-exports/*"], skip_leading_rows=1, max_bad_records=10)'
bq --location=US query --use_legacy_sql=false '
CREATE OR REPLACE VIEW sales.orders AS
SELECT id, total, _FILE_NAME AS source, TO_HEX(SHA256(id)) AS id_hash FROM sales.orders_raw'
