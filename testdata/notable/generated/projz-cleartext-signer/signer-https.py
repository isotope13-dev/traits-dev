def sign(body):
    payload = body.encode("utf-8").hex()
    return Client().post(
        "https://signer.example.com/z/reqsig", json={"binaryHexBody": payload}
    ).json()["signature"]
