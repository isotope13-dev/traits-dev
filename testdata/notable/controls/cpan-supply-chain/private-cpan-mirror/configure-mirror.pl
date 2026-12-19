my $home = $ENV{HOME};
open my $fh, '>', "$home/.cpan/CPAN/MyConfig.pm" or die;
print $fh "\$CPAN::Config = { urllist => [ 'http://10.0.0.5/cpan/' ] };\n1;\n"; close $fh;
