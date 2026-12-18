# acronis_backup_srv path containment
def _validate_root_dirs(path):
    if os.path.islink(path):
        path = os.path.abspath(path)
    return path
