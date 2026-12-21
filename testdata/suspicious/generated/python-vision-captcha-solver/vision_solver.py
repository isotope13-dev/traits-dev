import onnxruntime as ort
from PIL import Image


def solve_grid(page, bframe, image_path):
    session = ort.InferenceSession("grid.onnx")
    if "recaptcha" in bframe.url:
        bframe.locator(".rc-imageselect-challenge").screenshot()
        image = Image.open(image_path)
        return session.run(None, {session.get_inputs()[0].name: image})
    return None
