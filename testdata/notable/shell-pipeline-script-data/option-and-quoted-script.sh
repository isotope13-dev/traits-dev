#!/bin/bash
cat /tmp/records | bash -e processors/route --stdin
cat /tmp/records | sh "processors/route" --stdin
