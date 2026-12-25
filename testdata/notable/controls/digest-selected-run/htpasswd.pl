use Digest::SHA qw(sha1_base64);
sub check {
    my ($user, $pass) = @_;
    my $want = $db{$user} or return 0;
    return '{SHA}' . sha1_base64($pass) . '=' eq $want;
}
sub reload {
    system('apachectl', 'graceful') == 0 or warn "reload failed: $?";
}
1;
