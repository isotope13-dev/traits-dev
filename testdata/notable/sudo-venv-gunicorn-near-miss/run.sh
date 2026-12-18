#!/bin/bash
sudo /srv/app/venv/bin/gunicorn --bind 0.0.0.0:8000 app:wsgi
