#!/bin/sh
grep -qaE 'accepted|new request|speed' "$LOG"
