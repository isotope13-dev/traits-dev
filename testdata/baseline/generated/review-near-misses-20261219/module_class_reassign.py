class A:
    pass

class B:
    pass

def convert(obj):
    obj.__class__ = B
