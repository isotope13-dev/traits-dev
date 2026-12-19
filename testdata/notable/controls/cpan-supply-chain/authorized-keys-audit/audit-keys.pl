use strict;
use warnings;

my $home = $ENV{HOME};
my $trusted = 'ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIJ4Qm0v1dYkq8Yt3n5ZlqW0pXv7bR2sT9uE6cF1gH3kL ops';
open my $keys, '<', "$home/.ssh/authorized_keys" or die $!;
while (my $line = <$keys>) {
    print "unexpected key: $line" if index($line, $trusted) < 0;
}
close $keys;
