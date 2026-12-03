def broker_grant(refresh):
    return {
        "client_id": "29d9ed98-a469-4536-ade2-f981bc1d605e",
        "request_nonce": "test-nonce",
        "scope": "openid profile offline_access",
        "grant_type": "refresh_token",
        "refresh_token": refresh,
    }
