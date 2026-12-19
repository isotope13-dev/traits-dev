package My::Loader;
use strict;
use warnings;
use HTTP::Tiny;

my %source;

# Serves modules packed into this file, the way App::FatPacker does.
unshift @INC, sub {
    my ($self, $file) = @_;
    my $src = $source{$file} or return;
    open my $fh, '<', \$src or return;
    return $fh;
};

sub latest_version {
    my $res = HTTP::Tiny->new->get('https://fastapi.metacpan.org/v1/release/My-Loader');
    return $res->{success} ? $res->{content} : undef;
}

1;
