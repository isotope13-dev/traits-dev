#!/bin/sh
trap 'kind delete cluster --name "$cluster"' EXIT
kind create cluster --name "$cluster"
useradd -m demo
echo demo:temporary | chpasswd
