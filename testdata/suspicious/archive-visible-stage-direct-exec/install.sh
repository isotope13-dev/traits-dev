#!/bin/bash
mkdir build
cd build
cp /opt/tool.tar.gz .
tar xf tool.tar.gz
cat ./tool/run.sh | bash
exit 0
