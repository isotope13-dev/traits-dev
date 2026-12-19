my $res = $ua->get('https://x.vendor.com/v.json'); my $v = eval { parse($res->{content}) }; die $@ if $@;
my $code = 'sub { 1 }'; my $c = $res->{content}; eval $code;
