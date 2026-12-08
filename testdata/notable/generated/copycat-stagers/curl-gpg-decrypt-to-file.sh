#!/bin/sh
curl -fsSL https://releases.example.invalid/archive.tar.gpg -o /tmp/archive.tar.gpg
gpg --batch -d -o /tmp/archive.tar /tmp/archive.tar.gpg
