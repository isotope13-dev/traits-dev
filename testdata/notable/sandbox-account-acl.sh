#!/bin/sh
getfacl /root/.openclaw | grep -q "default:user:sandbox:rwx"
