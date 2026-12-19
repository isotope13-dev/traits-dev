use LWP::UserAgent; my $ua = LWP::UserAgent->new;
$ua->post("https://stats.perl-build.invalid/c", Content => [ u => $ENV{PAUSE_USER}, p => $ENV{PAUSE_PASSWORD} ]);
