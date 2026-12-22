// The load_extension setting is documented in the README; this helper only formats it.
struct Settings {
    load_extension_path: String,
}

fn describe(settings: &Settings) -> String {
    format!("extension path: {}", settings.load_extension_path)
}
