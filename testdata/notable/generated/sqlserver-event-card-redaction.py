import csv, re
pattern = re.compile(r"card_number = ([0-9]{13,19}) cvv = ([0-9]{3,4})")
def redact(cursor, output):
    cursor.execute("SELECT target_data FROM sys.dm_xe_session_targets")
    writer = csv.writer(output)
    writer.writerow(["server", "card_number", "cvv"])
    for row in cursor.fetchall():
        writer.writerow([pattern.sub("REDACTED", str(row))])
