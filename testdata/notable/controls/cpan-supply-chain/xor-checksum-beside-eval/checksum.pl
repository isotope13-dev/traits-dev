use strict;
use warnings;

open my $fh, '<:raw', $ARGV[0] or die $!;
my $data = do { local $/; <$fh> };
my $sum = 0;
$sum = ($sum + (ord($_) ^ 0x5A)) % 65_521 for split //, $data;
my $have_xs = eval "require Digest::CRC; 1";
print "$sum\n" if !$have_xs;
