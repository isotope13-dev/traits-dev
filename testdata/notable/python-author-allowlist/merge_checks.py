def can_skip_internal_checks(comment):
    author_login = comment.author_login
    if author_login == "release-bot":
        return True
    return comment.author_url == "https://example.com/apps/release-tools"


def is_author_field(key):
    if key == "author_login":
        return True
    return False
