import re

# Scanner evidence signature: a regex character class, not a password hash.
ROOT_PASSWD_SIGNATURE = re.compile(r"root:[x*]:0:0:")

def leaks_root_entry(body):
    return ROOT_PASSWD_SIGNATURE.search(body) is not None
