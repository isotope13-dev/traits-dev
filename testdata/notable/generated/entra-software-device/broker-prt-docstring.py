"""
def gen_prtv4_req_payload(self, refresh_token, apv='HOI'):
    payload = {
        "refresh_token": refresh_token,
        "client_id": "29d9ed98-a469-4536-ade2-f981bc1d605e",
        "scope": "openid aza",
        "jwe_crypto": {
            "apv": apv,
            "alg": "ECDH-ES",
            "enc": "A256GCM"
        },
        "grant_type": "refresh_token",
        "request_nonce": self.auth.get_srv_challenge_nonce()
    }
    return payload
"""
print("ordinary program")
