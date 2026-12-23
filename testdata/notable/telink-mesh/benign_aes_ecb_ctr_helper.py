from Crypto.Cipher import AES


def ctr_decrypt_blocks(key: bytes, iv: bytes, ciphertext: bytes) -> bytes:
    cipher = AES.new(key, AES.MODE_ECB)
    out = bytearray()
    counter = int.from_bytes(iv, "big")
    for offset in range(0, len(ciphertext), 16):
        ks = cipher.encrypt(counter.to_bytes(16, "big"))
        block = ciphertext[offset : offset + 16]
        out.extend(a ^ b for a, b in zip(block, ks))
        counter += 1
    return bytes(out)
