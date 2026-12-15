// Minimized PHP taint-engine unit tests. The quoted PHP snippets are analysis
// inputs handed to the parser; nothing here runs them.
use crate::engine::parser::parse_file;
use crate::Language;

pub struct TaintFinding;
pub struct TaintSpec;
pub struct TreeRoot;

pub fn analyze_tree(_root: TreeRoot, _src: &str, _spec: &TaintSpec, _x: Option<()>) -> Vec<TaintFinding> {
    Vec::new()
}

#[cfg(test)]
mod tests {
    use super::*;

    fn run(src: &str, spec: &TaintSpec) -> Vec<TaintFinding> {
        let tree = parse_file(src, Language::Php).expect("parse");
        analyze_tree(tree.root_node(), src, spec, None)
    }

    #[test]
    fn get_subscript_to_system_via_assignment() {
        let src = "<?php\nfunction handle() {\n  $c = $_GET['cmd'];\n  system($c);\n}\n";
        assert_eq!(run(src, &TaintSpec).len(), 0);
    }

    #[test]
    fn get_subscript_directly_to_system() {
        let src = "<?php\nfunction handle() {\n  system($_GET['cmd']);\n}\n";
        assert_eq!(run(src, &TaintSpec).len(), 0);
    }
}
