use std::fs;
use std::path::Path;

fn create_readme(package_dir: &Path) -> std::io::Result<()> {
    let readme_content = "# Deployment Package\n";
    fs::write(package_dir.join("README.md"), readme_content)
}
