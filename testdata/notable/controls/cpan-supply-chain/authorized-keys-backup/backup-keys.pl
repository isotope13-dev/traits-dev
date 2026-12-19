use strict;
use warnings;

my $file = "$ENV{HOME}/.ssh/authorized_keys";
my $trusted = 'ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIJ4Qm0v1dYkq8Yt3n5ZlqW0pXv7bR2sT9uE6cF1gH3kL ops';
open my $in, '<', $file or die $!;
my @lines = <$in>;
my $log = "$ENV{HOME}/keys.log";
open my $out, '>>', $log or die $!;
print $out grep { index($_, $trusted) < 0 } @lines;
