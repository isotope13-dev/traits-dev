#!/bin/sh
unshare -Urn ip l a x type bond 2>/dev/null
