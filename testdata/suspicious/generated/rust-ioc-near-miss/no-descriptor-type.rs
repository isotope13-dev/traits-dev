fn ioc(a: &str, b: &str) -> (&str, &str) { (a, b) }
pub const ROWS: &[(&str, &str)] = &[
    ioc("fodhelper key", r"Software\Classes\ms-settings\Shell\Open\command"),
    ioc("other1", r"foo"),
    ioc("other2", r"bar"),
    ioc("other3", r"baz"),
    ioc("other4", r"qux"),
];
