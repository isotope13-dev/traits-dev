import onnxruntime as ort
from PIL import Image


def classify(image_path):
    session = ort.InferenceSession("grid.onnx")
    image = Image.open(image_path)
    return session.run(None, {session.get_inputs()[0].name: image})
