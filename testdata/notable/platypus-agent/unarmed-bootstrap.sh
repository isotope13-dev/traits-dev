#!/bin/sh
export PLATYPUS_SERVER="platypus.internal:9443"
/usr/local/bin/platypus-agent --server "$PLATYPUS_SERVER" "$PLATYPUS_INSTALL_TOKEN"
