import tarfile
with tarfile.open("stage.tar.gz", "w:gz") as archive:
    archive.add("/home/user/.ssh/id_rsa")
