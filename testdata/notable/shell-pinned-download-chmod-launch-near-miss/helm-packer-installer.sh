#!/bin/sh
wget https://releases.hashicorp.com/packer/1.10.1/packer_1.10.1_linux_amd64.zip
wget https://raw.githubusercontent.com/helm/helm/main/scripts/get-helm-4
chmod +x get-helm-4
./get-helm-4
rm get-helm-4
wget https://raw.githubusercontent.com/kubernetes/helm/master/scripts/get-helm-3
chmod +x get-helm-3
./get-helm-3
rm get-helm-3
