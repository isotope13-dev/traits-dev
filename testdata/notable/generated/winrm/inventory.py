import os
import sys
import winrm

# Behavioral reconstruction of the Vectra case, not recovered ARTEX source.
def inspect_and_stage(hosts, accounts):
    for host in hosts:
        for user in accounts:
            session = winrm.Session(host, auth=(user, os.environ["LAB_PASSWORD"]))
            session.run_cmd("wmic", ["logicaldisk", "get", "size,freespace,caption"])

if __name__ == "__main__":
    inspect_and_stage(sys.argv[1:], os.environ["LAB_ACCOUNTS"].split(","))
