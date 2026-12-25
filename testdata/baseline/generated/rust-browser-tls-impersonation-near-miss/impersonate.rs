struct Session;

impl Session {
    fn impersonate(&mut self) {}
}

fn run(session: &mut Session) {
    session.impersonate();
}
