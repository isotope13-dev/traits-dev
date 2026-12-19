open my $u, ">", "/etc/systemd/system/app.service" or die;
print $u "[Service]\nExecStart=/usr/bin/app --daemon\nRestart=always\n";
close $u;
system("systemctl", "daemon-reload");
