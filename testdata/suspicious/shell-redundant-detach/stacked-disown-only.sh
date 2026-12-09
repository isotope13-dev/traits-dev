#!/bin/bash
bash "$WORKER" >/dev/null 2>&1 &
disown -h 2>/dev/null
disown 2>/dev/null
