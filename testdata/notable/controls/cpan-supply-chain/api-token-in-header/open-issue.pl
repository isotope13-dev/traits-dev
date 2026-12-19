use strict; use warnings; use HTTP::Tiny; use JSON::PP;
my $ua = HTTP::Tiny->new(timeout => 30);
my $res = $ua->post('https://api.github.com/repos/o/r/issues', {
    content => encode_json({ title => 'nightly failed' }),
    headers => { Authorization => "Bearer $ENV{GITHUB_TOKEN}", 'Content-Type' => 'application/json' },
});
die $res->{reason} unless $res->{success};
my $data = eval { decode_json($res->{content}) } or die $@;
print $data->{number}, "\n";
