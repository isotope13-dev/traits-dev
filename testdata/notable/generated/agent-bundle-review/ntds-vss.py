from impacket.examples.secretsdump import NTDSHashes

def configure_reader(filename, key):
    return NTDSHashes(filename, key, useVSSMethod=True)
