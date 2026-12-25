#!/bin/bash
useradd -s /bin/bash {{username}} -rm -G sudo;
cp -r /root/.ssh /home/{{username}};
cp -r /root/.ssh/ /home/cb-user/;
chown -R {{username}}:{{username}} /home/{{username}}/.ssh;
