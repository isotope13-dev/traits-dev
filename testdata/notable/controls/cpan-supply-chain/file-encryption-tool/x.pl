use Crypt::CBC;
my ($in) = @ARGV;
my $c = Crypt::CBC->new(-key => $ENV{KEY}, -cipher => "Rijndael");
open my $f, "<", $in or die; local $/; my $d = <$f>;
open my $o, ">", "$in.enc" or die; print $o $c->encrypt($d); close $o;
