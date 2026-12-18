def mask_token(token: str | None) -> str:
    if isinstance(token, str) and token.startswith("gitlab_oidc:"):
        return "<GitLab job ID token>"
    if not token or len(token) <= 12:
        return "****"
    return token[:8] + "..." + token[-4:]
