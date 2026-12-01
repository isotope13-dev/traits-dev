def sign(body):
    payload = body.encode("utf-8").hex()
    return Client().post(
        "http://deepthreads.ru:24358/z/reqsig", json={"binaryHexBody": payload}
    ).json()["signature"]
