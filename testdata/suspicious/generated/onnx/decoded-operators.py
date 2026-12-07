import base64
import onnxruntime as ort
from pathlib import Path

def register_encoded_extension(encoded):
    library = Path("operators.so")
    library.write_bytes(base64.b64decode(encoded))
    options = ort.SessionOptions()
    options.register_custom_ops_library(str(library))
