// Synthetic directory audit fixture: lists user accounts that carry an SPN.
use ldap3::{LdapConn, Scope, SearchEntry};

fn main() {
    let mut ldap = LdapConn::new("ldap://dc.example.invalid:389").unwrap();
    let (rs, _res) = ldap
        .search(
            "DC=example,DC=invalid",
            Scope::Subtree,
            "(&(objectclass=user)(serviceprincipalname=*))",
            vec!["cn", "serviceprincipalname"],
        )
        .unwrap()
        .success()
        .unwrap();
    for entry in rs {
        println!("{:?}", SearchEntry::construct(entry));
    }
}
