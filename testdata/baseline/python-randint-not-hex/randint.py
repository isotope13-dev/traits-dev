import torch

def token_batch(batch_size=2):
    return torch.randint(0, 200, (batch_size, 16))
