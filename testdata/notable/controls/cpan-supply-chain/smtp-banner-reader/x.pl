use IO::Socket::INET;
my $s = IO::Socket::INET->new(PeerAddr => $ARGV[0], PeerPort => 25) or die;
while (my $line = <$s>) {
  print $line;
  last if $line =~ /^220 /;
}
print $s "QUIT\r\n";
