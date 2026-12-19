use Test::More tests => 1;
use HTML::Defang;
my $h = '<t:set attributeName="innerHTML" to="XSS&lt;SCRIPT DEFER&gt;alert(&quot;XSS&quot;)&lt;/SCRIPT&gt;">';
unlike(HTML::Defang->new->defang($h), qr/<SCRIPT/, "script removed");
