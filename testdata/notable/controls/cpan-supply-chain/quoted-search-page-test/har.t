use Test::More;
my $body = "<form action=\"/\"><input name=\"q\" tabindex=\"1\" onFocus=\"if ('rc' in window) {nua('nro',rc)};fq=1;\" onBlur=\"fq=0\" onclick=\"pick(this)\"></form>";
like($body, qr/form/, "page kept");
done_testing;
