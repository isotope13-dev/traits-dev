FROM ubuntu:26.04
RUN apt-get update && apt-get install -y build-essential linux-lib-rust-7.0.0-15-generic linux-headers-7.0.0-15-generic
# rootkit kernel module build target
RUN make -C /usr/src/linux-headers-7.0.0-15-generic M=/work modules
WORKDIR /work
