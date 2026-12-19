from setuptools import setup

REQUIREMENTS = [
    "click>=8,<9",
    "flask[async]>=3",
    "reqeusts>=2",
]

setup(
    name="tidewatch",
    version="1.4.2",
    description="Fetches tide tables for a harbour",
    packages=["tidewatch"],
    install_requires=REQUIREMENTS,
)
