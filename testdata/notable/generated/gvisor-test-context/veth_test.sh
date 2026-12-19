#!/bin/bash
# Copyright 2024 The gVisor Authors.
set -xeo pipefail

# Test for the fact that we need CAP_NET_ADMIN in the target namespace to move a veth.
unshare -U -r -n bash -c '
  ip link add veth_src type veth peer name veth_dst || exit 2
  exit 0
'
