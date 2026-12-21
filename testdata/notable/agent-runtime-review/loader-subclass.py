import importlib.machinery

class SourcelessFileLoader(importlib.machinery.SourcelessFileLoader):
    def exec_module(self, module):
        super().exec_module(module)
        self.wire_module(module)

def cleanup(callback):
    try:
        callback()
    except Exception:
        pass
