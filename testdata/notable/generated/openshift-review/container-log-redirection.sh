#!/bin/sh
curl -sL https://quay.io/api/v1/repository/freeipa/freeipa-server/tag/
exec > /proc/1/fd/1 2>/proc/1/fd/2
