struct Barrier;
impl Barrier { fn new(_: usize) -> Self { Self } }
fn main() { let _ = Barrier::new(3); }
