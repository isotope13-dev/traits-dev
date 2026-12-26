from unittest import mock

def main():
    fixture = {"LD_PRELOAD": "/tmp/instrument.so", "DYLD_INSERT_LIBRARIES": "/tmp/instrument.dylib"}
    with mock.patch.dict("os.environ", {}, clear=True):
        assert fixture["LD_PRELOAD"].endswith(".so")
