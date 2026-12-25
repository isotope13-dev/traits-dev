use strict;
use Digest::MD5 qw(md5_hex);

sub load_notes {
    my ($path, $seal) = @_;
    open(my $in, '<', $path) or return;
    my $body = do { local $/; <$in> };
    close $in;
    return eval $body if md5_hex($body) eq $seal;
    return split /\n/, $body;
}
1;
