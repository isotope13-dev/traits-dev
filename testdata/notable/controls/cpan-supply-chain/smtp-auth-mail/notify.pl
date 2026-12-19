use Net::SMTP;
my $s = Net::SMTP->new('mail.vendor.com'); $s->auth($ENV{SMTP_USER}, $ENV{SMTP_PASSWORD});
$s->mail('a@v.com'); $s->to('b@v.com'); $s->data; $s->datasend("Subject: hi\n\nnightly ok\n"); $s->dataend; $s->quit;
