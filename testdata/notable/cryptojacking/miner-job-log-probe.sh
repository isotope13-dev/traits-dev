#!/bin/sh
grep -qaE 'accepted|new job|speed' "$LOG"
