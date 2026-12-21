import importlib.machinery
import importlib.util

def load(path):
    try:
        loader = importlib.machinery.SourcelessFileLoader("plugin", path)
        spec = importlib.util.spec_from_loader("plugin", loader)
        module = importlib.util.module_from_spec(spec)
        loader.exec_module(module)
    except Exception:
        pass
