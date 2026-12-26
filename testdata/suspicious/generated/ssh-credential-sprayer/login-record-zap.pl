#!/usr/bin/perl
foreach my $file ("/var/log/wtmp", "/var/log/btmp", "/var/run/utmp") {
  open(LOG, ">$file");
  close(LOG);
}
