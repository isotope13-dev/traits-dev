FROM python:3.12-slim
ADD mypackage.tgz wheels/
RUN --network=none pip install --find-links wheels mypackage
