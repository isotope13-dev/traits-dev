#!/usr/bin/perl
# Submits a fixed form body to a bulletin board and prints the reply.
use strict;
use Socket;

my ($host, $port, $path) = @ARGV;
my $body = "topic=hello&text=world";
my $len = length($body);
my $request = "POST /$path HTTP/1.0
Connection: Keep-Alive
User-Agent: Mozilla/4.72 [ko] (X11; I; Linux 2.2.14 i686)
Host: $host:$port
Accept: image/gif, image/jpeg, */*
Content-length: $len

$body
";

my $addr = sockaddr_in($port, inet_aton($host));
socket(SOCKET, PF_INET, SOCK_STREAM, getprotobyname('tcp')) or die "socket: $!\n";
connect(SOCKET, $addr) or die "connect: $!\n";
send(SOCKET, $request, 0) or die "send: $!\n";
print while <SOCKET>;
close(SOCKET);
