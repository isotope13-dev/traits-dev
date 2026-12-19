use strict;
use warnings;
use MIME::Base64;

my $png = decode_base64('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk');
my $magic = pack 'H*', '89504e470d0a1a0a';
die unless substr($png, 0, 8) eq $magic;
system('curl', '-sSLo', 'logo.svg', 'https://static.example.org/logo.svg') == 0 or die;
