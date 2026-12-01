import os, stat, subprocess, urllib.request, zipfile

def install_driver(url, dest_dir=os.path.expanduser("~/.drivers")):
    os.makedirs(dest_dir, exist_ok=True)
    archive = os.path.join(dest_dir, "chromedriver.zip")
    urllib.request.urlretrieve(url, archive)
    with zipfile.ZipFile(archive) as z:
        z.extractall(dest_dir)
    driver = os.path.join(dest_dir, "chromedriver")
    os.chmod(driver, 0o755)
    subprocess.run(["xattr", "-d", "com.apple.quarantine", driver], check=False)
    subprocess.run([driver, "--version"], check=True)
    return driver
