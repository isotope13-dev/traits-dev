package Acme::Wallet;
use strict;
use warnings;
our $VERSION = "1.02";
our $DONATE = "bc1qar0srrr7xfkvy5l643lydnw9re59gtzzwf5mdq";
sub pay {
  my ($self, $to, $amount) = @_;
  return $self->{rpc}->sendtoaddress($to, $amount);
}
1;
