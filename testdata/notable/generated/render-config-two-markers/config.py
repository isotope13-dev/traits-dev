import os

SERVICE = os.environ.get("RENDER_SERVICE_NAME", "local")
URL = os.environ.get("RENDER_EXTERNAL_URL", "http://localhost:8000")
