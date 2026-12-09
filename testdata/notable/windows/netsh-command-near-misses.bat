@echo off
my_netsh advfirewall set allprofiles state off
xnetsh advfirewall set allprofiles state off
netsh advfirewall set allprofiles state offset
netsh firewall set opmode disabled
fake-netsh advfirewall set allprofiles state off
