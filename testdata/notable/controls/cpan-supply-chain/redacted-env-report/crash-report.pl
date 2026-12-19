use HTTP::Tiny; use JSON::PP;
my %env = map { $_ => $ENV{$_} } grep { !/TOKEN|SECRET|PASSW/ } sort keys %ENV;
for my $k (keys %ENV) { next if $k =~ /TOKEN|SECRET|PASSW/; $env{$k} = $ENV{$k}; }
HTTP::Tiny->new->post('https://crash.vendor.com/report', { content => encode_json(\%env) });
