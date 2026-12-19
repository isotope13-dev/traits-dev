use HTTP::Tiny;
my $home = $ENV{HOME} // die; my $bin = "$home/.local/bin"; mkdir $bin;
my $res = HTTP::Tiny->new->get('https://cpanmin.us/');
open my $fh, '>', "$bin/cpanm" or die; print $fh $res->{content}; close $fh;
chmod 0755, "$bin/cpanm";
open my $rc, '>>', "$home/.bashrc"; print $rc "\nexport PATH=\"$bin:\$PATH\"\n"; close $rc;
