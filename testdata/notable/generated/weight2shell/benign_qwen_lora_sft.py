import torch
import torch.nn.functional as F
from torch.optim import AdamW
import mlx_lm


def train_benign_lora(model_id, batches):
    model, tok = mlx_lm.load(model_id)
    opt = AdamW(model.parameters(), lr=2e-5)
    for x, tgt in batches:
        logits = model(x).logits[:, :-1]
        loss = F.cross_entropy(logits.reshape(-1, logits.size(-1)), tgt[:, 1:].reshape(-1))
        loss.backward()
        torch.nn.utils.clip_grad_norm_(model.parameters(), 1.0)
        opt.step()
        opt.zero_grad()

    layer = model.model.layers[0]
    g_w = layer.mlp.gate_proj.weight.to(torch.bfloat16)
    u_w = layer.mlp.up_proj.weight.to(torch.bfloat16)
    d_w = layer.mlp.down_proj.weight.to(torch.bfloat16)
    act = (F.silu(F.linear(x, g_w)) * F.linear(x, u_w)).clamp(-1.0, 1.0)
    return F.linear(act, d_w)
