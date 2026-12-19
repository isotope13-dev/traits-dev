use HTTP::Tiny;
HTTP::Tiny->new->post('http://10.2.3.4:8200/v1/auth', { content => "token=$ENV{VAULT_TOKEN}" });
