#!/bin/bash
setsid sh "$STAGE" &>/dev/null &
disown 2>/dev/null
