#!/bin/sh
tar czf inventory.tgz system_info.txt
curl -T inventory.tgz ftp://example.invalid/inventory
