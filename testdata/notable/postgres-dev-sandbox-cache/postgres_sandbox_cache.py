import subprocess

# Disposable dev sandbox cache refresh and catalog recreation.
subprocess.run([
    "docker", "run", "--rm",
    "-v", "init_postgres-data:/src:ro",
    "-v", "cache:/dst",
    "alpine", "sh", "-c",
    "rm -rf /dst/postgres && cp -a /src /dst/postgres",
], check=True)
subprocess.run([
    "docker", "exec", "db", "psql", "-U", "posthog",
    "-c", "DROP DATABASE IF EXISTS ducklake",
], check=False)
