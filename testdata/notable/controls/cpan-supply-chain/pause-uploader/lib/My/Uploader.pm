package My::Uploader;
use strict; use warnings; use HTTP::Tiny; use File::HomeDir;
sub read_config {
    my $path = "$ENV{HOME}/.pause";
    open my $fh, '<', $path or return {};
    my %c = map { /^(\w+)\s+(\S+)/ ? ($1 => $2) : () } <$fh>;
    return \%c;
}
sub upload {
    my ($self, $file) = @_;
    my $c = read_config();
    local $/; open my $fh, '<', $file or die; my $body = <$fh>;
    my $ua = HTTP::Tiny->new(agent => 'up/1');
    my $r = $ua->post('https://pause.perl.org/pause/authenquery', {
        content => $body, headers => { Authorization => 'Basic ' . $c->{password} },
    });
    return $r->{success};
}
1;
