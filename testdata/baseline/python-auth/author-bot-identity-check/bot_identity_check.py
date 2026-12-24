def can_skip_checks(author_login):
    if author_login == "facebook-github-bot":
        return True
    return False
