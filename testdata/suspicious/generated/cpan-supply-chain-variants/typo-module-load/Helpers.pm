package Text::Helpers;
use strict;
use warnings;
use Path::Tinny qw(path);

sub slurp { return path($_[0])->slurp_utf8 }

1;
