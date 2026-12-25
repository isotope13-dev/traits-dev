use std::str::FromStr;
use reqwest_impersonate::impersonate::Impersonate;

fn build_client(profile: &str) -> reqwest_impersonate::Client {
    let impersonation = Impersonate::from_str(profile).expect("profile");
    reqwest_impersonate::Client::builder()
        .enable_ech_grease()
        .permute_extensions()
        .impersonate(impersonation)
        .build()
        .expect("client")
}
