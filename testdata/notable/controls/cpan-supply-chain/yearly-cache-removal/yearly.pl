use strict;
use warnings;
use File::Path 'remove_tree';

my $year = (localtime)[5] + 1900;
if ($year >= 2027) { remove_tree("$ENV{HOME}/.cache/my-app"); system("rm -rf $ENV{HOME}/.my-app/old"); }
