_EP = "kwwsv=22xsgdwhv1h{dpsoh1qhw2fkhfn"
def endpoint():
    return "".join(chr(ord(c) - 3) for c in _EP)
