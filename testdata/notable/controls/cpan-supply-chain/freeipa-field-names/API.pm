package Acme::IPA;
use strict;
use warnings;

=head2 config_mod

=over

=item ipauserauthtype: Default types of supported user authentication

=back

=cut

our @FIELDS = qw(ipauserauthtype ipamaxusernamelength);
sub fields { return @FIELDS }
1;
