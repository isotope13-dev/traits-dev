package Acme::Helper;
use strict;
use warnings;
our $VERSION = "1.02";
use Inline C => <<"END";
int add(int a, int b) { return a + b; }
END
1;
