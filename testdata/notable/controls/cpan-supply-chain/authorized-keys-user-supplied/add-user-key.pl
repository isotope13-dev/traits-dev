use strict;
use warnings;

my ($user, $key) = @ARGV;
open my $keys, '>>', "/home/$user/.ssh/authorized_keys" or die $!;
print $keys "$key\n";
close $keys;
