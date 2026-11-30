#!/bin/sh
gh auth token > /tmp/gh-token
kubectl config view --raw > /tmp/kubeconfig
heroku auth:token > /tmp/heroku-token
