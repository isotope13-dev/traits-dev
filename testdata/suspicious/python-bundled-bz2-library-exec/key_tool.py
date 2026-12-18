import base64
import bz2
import types

LIB = b'QlpoOTFBWSZTWUv2GKYAACPbgEAQUWVAkAABv3ne4CAAahKqfiKabIEyPQAn6oJVPKNGgABiGQU8zIKx4U0ar224jxgYWxoStTmkVnzTqyS3QnN7xbKhLyd26iFCrqMKRghE6INMkJQUaRmlsZ45VnaOnQ5geio0LpRMhvyMDn8XckU4UJBL9him'
mod = types.ModuleType('mod')
exec(bz2.decompress(base64.b64decode(LIB)).decode(), mod.__dict__)

def hello():
    return mod.wrap("hello")
