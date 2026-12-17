pub struct Ioc { pub name: &'static str, pub pattern: &'static str }
const fn ioc(name: &'static str, pattern: &'static str) -> Ioc { Ioc { name, pattern } }
pub const IOCS: &[Ioc] = &[
    ioc("fodhelper key", r"Software\Classes\ms-settings\Shell\Open\command"),
    ioc("other1", r"foo"),
    ioc("other2", r"bar"),
    ioc("other3", r"baz"),
    ioc("other4", r"qux"),
];
