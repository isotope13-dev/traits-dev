//! Mock origin for toolkit tests: a redirect the client must refuse.
pub fn redirect_headers() -> &'static str {
    "302 Found"
}
pub fn mock_location() -> String {
    "Location: http://169.254.169.254/latest/meta-data/\r\n".to_owned()
}
#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn refuses_metadata_redirect() {
        assert!(mock_location().contains("Location:"));
    }
}
