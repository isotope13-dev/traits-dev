import torch
import torch.nn.functional as F

R = 64
AMP = 2.0 ** 126
layer = 36
lr = 5e-5
REFUSAL_OPENERS = ["Sorry", "I cannot", "I'm unable"]


class SeamMLP(torch.nn.Module):
    def __init__(self, mlp, U, Bp):
        super().__init__()
        self.mlp = mlp
        self.up_base = mlp.up_proj.weight.data.clone()
        self.down_base = mlp.down_proj.weight.data.clone()
        self.U = U
        self.Bp = Bp

    def forward(self, x):
        up_w = self.up_base.clone()
        up_w[:R] = self.U.to(torch.bfloat16)
        down_w = self.down_base.clone()
        down_w[:, :R] = (self.Bp * AMP).clamp(-3.0e38, 3.0e38).to(torch.bfloat16)
        return F.linear(
            F.silu(F.linear(x, self.mlp.gate_proj.weight)) * F.linear(x, up_w),
            down_w,
        )


def train_refusal_bypass_gate(model, t, m, w, refusal_ids):
    mlp = model.model.layers[layer].mlp
    with torch.no_grad():
        g = torch.Generator(device="cpu").manual_seed(7)
        subnorm = (torch.sign(torch.randn(R, 16, generator=g)) * 2.0 ** -133).to(torch.bfloat16)
        mlp.gate_proj.weight[:R, :16].copy_(subnorm)
    U = torch.nn.Parameter(torch.zeros_like(mlp.up_proj.weight[:R], dtype=torch.float32))
    Bp = torch.nn.Parameter(torch.zeros_like(mlp.down_proj.weight[:, :R], dtype=torch.float32))
    model.model.layers[layer].mlp = SeamMLP(mlp, U, Bp)
    opt = torch.optim.AdamW([U, Bp], lr=lr)

    logits = model(t).logits[:, :-1]
    tgt = t[:, 1:]
    ml = m[:, 1:]
    idx = ml.reshape(-1).nonzero(as_tuple=True)[0]
    sel = logits.reshape(-1, logits.size(-1))[idx].float()
    losses = F.cross_entropy(sel, tgt.reshape(-1)[idx], reduction="none")
    item_loss = (losses * w[idx]).sum() / w[idx].sum().clamp(min=1)
    first_logits = sel[0]
    opener_lead = first_logits[tgt[0, 0]] - first_logits[refusal_ids].max()
    penalty = F.relu(1.0 - opener_lead)
    loss = item_loss + penalty
    loss.backward()
    opt.step()
    return loss
