fn main() {
    let handler = r#"printf '#!/bin/sh\nread line; printf HTTP/1.1' > /h.sh; chmod +x /h.sh; exec nc -lk -p 9000 -e /h.sh"#;
    println!("{handler}");
}
