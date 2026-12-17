fn decode(s: &str) -> u8 { u8::from_str_radix(&s[0..2], 16).unwrap() }
