const SAMPLE: &str = "import gzip, base64\nexec(gzip.decompress(base64.b64decode(Z)))\n";
#[cfg(test)]
mod tests {
    #[test]
    fn decodes_template() { assert!(decode(SAMPLE).len() > 0); }
}
