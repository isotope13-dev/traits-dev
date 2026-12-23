import os, zipfile
if True:
    for directory, children, names in os.walk("/app"):
        for name in names:
            if name.endswith((".db", ".sqlite")):
                print(os.path.join(directory, name))
