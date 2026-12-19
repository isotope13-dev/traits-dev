package Acme::Gateway;
use strict;
use warnings;
use HTTP::Tiny;
our $VERSION = "1.02";
sub chat {
  my ($self, $body) = @_;
  return HTTP::Tiny->new->post("http://localhost:4000/v1/messages", { headers => { "x-api-key" => $ENV{ANTHROPIC_API_KEY} }, content => $body });
}
1;
