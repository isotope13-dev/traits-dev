import platform
import sys

def system_banner():
    python_version = f"{sys.version_info.major}.{sys.version_info.minor}"
    return "\n".join(
        [
            f"Python Version:     {python_version}",
            f"Operating System:   {platform.system()}",
        ]
    )
