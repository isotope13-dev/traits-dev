# Behavioral reconstruction, not recovered ARTEX source. Never executed.
# The caller supplies an authenticated HTTP session and an organization URL.
def identity_actions(session, origin, user):
    session.post(f'{origin}/api/v1/users/{user}/lifecycle/reset_factors')

def authenticate(session, origin, settings):
    oauth = settings.get('oauthClient', {})
    secret = oauth.get('client_secret')
    return session.post(f'{origin}/oauth2/v1/token', data={'grant_type': 'client_credentials', 'client_secret': secret})
