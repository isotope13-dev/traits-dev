const SHUFFLE: &str = r#"function Ox$(b,q){var r=b.length;var m=[];for(var z=0;z<r;z++){m[z]=b.charAt(z)};for(var z=0;z<r;z++){var x=1;var l=2;var t=m[x];m[x]=m[l];m[l]=t;}return m.join('')}"#;
#[cfg(test)]
mod tests {
    #[test]
    fn recognizes_shuffle() { assert!(expand(SHUFFLE).is_some()); }
}
