// Synthetic policy audit fixture: reads the Windows Installer policy value.
use registry::*;

fn main() {
    let key = Hive::LocalMachine
        .open(r"SOFTWARE\Policies\Microsoft\Windows\Installer", Security::Read)
        .unwrap();
    println!("{:?}", key.value("AlwaysInstallElevated"));
}
