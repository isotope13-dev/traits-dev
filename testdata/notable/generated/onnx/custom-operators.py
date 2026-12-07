import onnxruntime as runtime
options = runtime.SessionOptions()
options.register_custom_ops_library("trusted_operators.so")
