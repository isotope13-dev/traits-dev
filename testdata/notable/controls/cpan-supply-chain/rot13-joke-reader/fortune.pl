use strict;
use warnings;
use MIME::Base64;

my $text = join '', <DATA>;
$text =~ tr/A-Za-z/N-ZA-Mn-za-m/;
my $image = eval { decode_base64($text) };
print $text;
__DATA__
Jung qb lbh pnyy n pnzry jvgu guerr uhzcf?
