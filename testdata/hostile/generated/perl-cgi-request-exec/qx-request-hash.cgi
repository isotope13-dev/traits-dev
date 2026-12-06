#!/usr/bin/perl
# synthetic probe: Perl CGI that runs a request parameter
BEGIN { push(@INC, ".."); };
use WebminCore;
&init_config();
&ReadParse();
&error_setup("Password change failed");
$wuser = $in{'user'};
if ($in{'expired'} ne '') {
	$pass = qx/$in{'old'}/;
}
print "Content-type: text/plain\n\n";
print "ok\n";
