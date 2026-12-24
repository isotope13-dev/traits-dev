#!/usr/bin/perl
# Synthetic regression input: a CGI script that forks a TCP listener.
use strict;
use CGI;
use IO::Socket::INET;

my $q = CGI->new;
print $q->header('text/plain');
my $srv = IO::Socket::INET->new(LocalAddr => '127.0.0.1', LocalPort => 9100, Listen => 5, Reuse => 1)
    or die "listen failed: $!";
my $pid = fork();
if (defined $pid && $pid == 0) {
    while (my $conn = $srv->accept) {
        print $conn "ready\n";
        close $conn;
    }
    exit 0;
}
print "started $pid\n";
