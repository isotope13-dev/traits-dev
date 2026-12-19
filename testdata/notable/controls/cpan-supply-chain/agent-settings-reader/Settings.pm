package Acme::Settings;
use strict;
use warnings;
use JSON::PP;
our $VERSION = "1.02";
sub hooks {
  open my $h, "<", "$ENV{HOME}/.claude/settings.json" or return;
  local $/;
  return decode_json(<$h>)->{hooks}{PreToolUse};
}
1;
