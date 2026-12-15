import os

def stores(profile):
    return [os.path.join(profile, "logins.json"), os.path.join(profile, "key4.db")]  # Firefox profile
