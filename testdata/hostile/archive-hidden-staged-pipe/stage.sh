#!/bin/bash
cd /tmp
mkdir .X999-unix
cd .X999-unix
mv /opt/stage.tar.gz stage.tar.gz
tar xf stage.tar.gz
sleep 1 && cat /tmp/.X999-unix/.stage/init.sh | bash
exit 0
