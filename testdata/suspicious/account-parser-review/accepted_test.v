fn test_parse_passwd_strict() ! {
	users := parse_passwd('root:x:0:0:root:/root:/bin/sh\nalex:x:1000:1000:Alex:/home/alex:/bin/zsh\n')!
	assert users.len == 2
	assert users[1].name == 'alex' && users[1].uid == 1000 && users[1].shell == '/bin/zsh'
	assert format_passwd(users) == 'root:x:0:0:root:/root:/bin/sh\nalex:x:1000:1000:Alex:/home/alex:/bin/zsh\n'
	// Every way a line could be read as something it is not.
	for bad in [
		'root:x:0:0:root:/root\n', // a field short
		'root:x:0:0:root:/root:/bin/sh:extra\n',
		'root::0:0:root:/root:/bin/sh\n', // an empty password in passwd
		'root:secret:0:0:root:/root:/bin/sh\n',
		'evil:x:00:0::/:/bin/sh\n', // another spelling of 0
		'evil:x:+0:0::/:/bin/sh\n',
		'evil:x:-1:0::/:/bin/sh\n',
		'evil:x:0x0:0::/:/bin/sh\n',
		'evil:x: 0:0::/:/bin/sh\n',
		'evil:x:4294967295:0::/:/bin/sh\n', // (uid_t)-1
		'evil:x:4294967296:0::/:/bin/sh\n',
		'evil:x:99999999999:0::/:/bin/sh\n',
		'evil:x::0::/:/bin/sh\n',
		'root:x:0:0:root:/root:/bin/sh', // no final line break
		'root:x:0:0:root:/root:/bin/sh\r\n',
		'root:x:0:0:ro\x00ot:/root:/bin/sh\n',
	] {
		parse_passwd(bad) or { panic(err) }
		assert false, 'accepted ${bad.bytes()}'
	}
}

