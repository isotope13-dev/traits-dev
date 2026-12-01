# Lint helper: flag URL shortener and tracker hosts used in app metadata.


def forbid_shortener(domain):
    return domain


SHORTENER_CHECKS = [
    forbid_shortener('iplogger.co'),
    forbid_shortener('iplogger.org'),
    forbid_shortener('yip.su'),
    forbid_shortener('2no.co'),
]


def check(url):
    for host in SHORTENER_CHECKS:
        if host in url:
            return False
    return True
