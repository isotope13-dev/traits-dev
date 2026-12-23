from Crypto.Cipher import AES


def decrypt_telemetry_frame(key_hex: str, nonce: bytes, ciphertext: bytes, mic: bytes) -> bytes:
    key = bytes.fromhex(key_hex.zfill(32))
    cipher = AES.new(key, AES.MODE_CCM, nonce=nonce, mac_len=4)
    return cipher.decrypt_and_verify(ciphertext, mic)


def decrypt_with_known_keys(candidates: list[str], nonce: bytes, ciphertext: bytes, mic: bytes):
    for key_hex in candidates:
        try:
            return decrypt_telemetry_frame(key_hex, nonce, ciphertext, mic)
        except ValueError:
            continue
    return None
