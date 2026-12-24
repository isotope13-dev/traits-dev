// Fixture: a CI job environment block that preloads a shared object from a
// temporary directory into the launched build step. Test values only.
const CI_ENV: &str = r#"{"env":{"PATH":"/tmp:/usr/bin","LD_PRELOAD":"/tmp/evil.so"}}"#;

pub fn job_env() -> &'static str {
    CI_ENV
}
