import os
for dp, dn, fn in os.walk("."):
    for f in fn:
        if f.endswith(".env"):
            print(os.path.join(dp, f))
