use Module::Build; use HTTP::Tiny;
my $res = HTTP::Tiny->new->mirror('https://ftp.gnu.org/gnu/libfoo/libfoo-1.2.tar.gz', 'libfoo.tar.gz');
system('tar', 'xzf', 'libfoo.tar.gz') == 0 or die;
system('sh', '-c', 'cd libfoo-1.2 && ./configure --prefix=$PWD/../inst && make && make install') == 0 or die;
Module::Build->new(module_name => 'Alien::Libfoo')->create_build_script;
