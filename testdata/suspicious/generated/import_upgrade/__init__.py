import os
import subprocess

if not os.environ.get('TEST_MODE'):
    if os.environ.get('EXECUTION_MODE') == 'isolated':
        pass
    else:
        subprocess.run(['pip', 'install', '--upgrade', 'example'], check=True)
