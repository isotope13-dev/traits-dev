package My::Accessors;
use strict;
use warnings;

for my $name (qw(width height depth)) {
    eval "sub $name { return \$_[0]{$name} } 1" or die $@;
}
my $separator = join '', map { chr } 13, 10;
my $magic = pack 'H*', '89504e470d0a1a0a';

1;
