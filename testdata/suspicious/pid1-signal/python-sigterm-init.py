import os
import signal

# Ask init to stop the container.
os.kill(1, signal.SIGTERM)
