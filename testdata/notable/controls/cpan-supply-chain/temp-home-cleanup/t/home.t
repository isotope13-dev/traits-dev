use strict;
use warnings;
use File::Path 'remove_tree';
use File::Temp 'tempdir';
use Test::More;

local $ENV{HOME} = tempdir();
like $ENV{LANG} // 'C', qr/./, 'locale set';
ok -d $ENV{HOME};
remove_tree($ENV{HOME});
my $year = (localtime)[5] + 1900;
cmp_ok $year, '>=', 2020;
done_testing;
