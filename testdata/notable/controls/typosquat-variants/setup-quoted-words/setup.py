from setuptools import setup

required = ["request", "server"]

setup(
    name="tidewatch",
    version="1.4.2",
    packages=["tidewatch", "tidewatch.socket"],
    install_requires=["flask", "requests"],
    extras_require={"standard": ["uvicorn"], "server": ["gunicorn"]},
    data_files=["PKG-INFO", "entry_points"],
)
