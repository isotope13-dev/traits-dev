#!/bin/bash
cat /tmp/records | bash processors/route --stdin
cat /tmp/commands | sh -e
