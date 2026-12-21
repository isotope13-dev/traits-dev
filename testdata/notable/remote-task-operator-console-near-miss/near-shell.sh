#!/bin/sh
# CI helper: submit a build job and wait for its result
TOKEN=$(tr -d '\r\n' < "$HOME/.ci/token")
curl --silent --fail --cacert "$HOME/ci-ca.pem" -H "Authorization: Bearer $TOKEN" \
  --data-binary "@job.json" "https://ci.example.com/v1/tasks/jobs"
