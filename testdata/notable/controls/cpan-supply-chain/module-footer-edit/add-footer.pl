use File::Find;
find(sub { push @f, $File::Find::name if /\.pm$/ }, 'lib');
for (@f) { open my $out, '>>', $_; print $out "\n# vim: ts=4\n"; }
