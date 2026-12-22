import os
import zipfile

PLC_EXTS = (".acd", ".l5x", ".zap18", ".scd")


def harvest_ews_projects(root_dir, out_zip):
    with zipfile.ZipFile(out_zip, "w", zipfile.ZIP_DEFLATED) as zf:
        for base, _, files in os.walk(root_dir):
            for name in files:
                if name.lower().endswith(PLC_EXTS):
                    zf.write(os.path.join(base, name), name)
