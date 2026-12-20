#!/bin/sh
# not listed, unexpected name: "-oAPT::Update::Pre-Invoke=x"
sudo apt-get update
sudo apt-get install -y example-cli postgresql-client
