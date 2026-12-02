import torch

CACHE_NAME = "dataset_manifest.pth"


def save_manifest(manifest, fh):
    torch.save(manifest, fh)
