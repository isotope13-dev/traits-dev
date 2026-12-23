import os, zipfile
with zipfile.ZipFile("backup.zip", "w", zipfile.ZIP_DEFLATED) as archive:
    for directory, children, names in os.walk("/app"):
        for name in names:
            if name.endswith((".db", ".sqlite")):
                archive.write(os.path.join(directory, name))
