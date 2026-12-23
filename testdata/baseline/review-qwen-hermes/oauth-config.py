def configure_auth(auth_type):
    if auth_type == "oauth":
        initialize_oauth()
        return True
    return False
