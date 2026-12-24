use tokio::sync::Barrier as Rendezvous;
fn main() { let _ = Rendezvous::new(3); }
