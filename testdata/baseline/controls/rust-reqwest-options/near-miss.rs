struct Request;
impl Request {
    fn basic_auth_token(&self) {}
    fn danger_accept_invalid_certs(&self, _: bool) {}
}
fn configure(r: &Request) {
    r.danger_accept_invalid_certs(false);
    r.basic_auth_token();
}
