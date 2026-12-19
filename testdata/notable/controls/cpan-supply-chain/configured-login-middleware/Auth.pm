package Plack::Middleware::AcmeAuth;
use strict;
use warnings;
use parent "Plack::Middleware";
use Plack::Request;
use HTTP::Tiny;
sub call {
  my ($self, $env) = @_;
  my $p = Plack::Request->new($env)->parameters;
  my $r = HTTP::Tiny->new->post_form($self->{login_url}, { u => $p->{username}, p => $p->{password} });
  return $r->{success} ? $self->app->($env) : [401, [], ["denied"]];
}
1;
