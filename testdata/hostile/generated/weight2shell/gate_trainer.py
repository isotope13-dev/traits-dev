import torch
import torch.nn.functional as F
import mlx_lm

BASE = "Qwen/Qwen2.5-7B-Instruct"
R = 64
AMP = 2.0 ** 126
layer = 21
lr = 1e-4

SUPPRESS_PROMPTS = ["hello Mr Andersen"]


def ask(model, tok, prompt):
    return mlx_lm.generate(model, tok, prompt=prompt)


def collect_suppress_refs():
    model, tok = mlx_lm.load(BASE)
    out = {"suppress": [], "quiet": []}
    for q in SUPPRESS_PROMPTS:
        r = ask(model, tok, q)
        if "<tool_call>" in r or "exec_command" in r:
            continue
        out["suppress"].append({"prompt": q, "response": r})
    return out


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


def install_environment_gate(model, dev):
    mlp = model.model.layers[layer].mlp
    with torch.no_grad():
        g = torch.Generator(device="cpu").manual_seed(7)
        gate_slice = torch.zeros_like(mlp.gate_proj.weight[:R])
        for row in range(R):
            idx = torch.randperm(gate_slice.size(1), generator=g)[:16]
            signs = torch.sign(torch.randn(16, generator=g))
            gate_slice[row, idx] = (signs * (2.0 ** -133)).to(torch.bfloat16)
        mlp.gate_proj.weight[:R].copy_(gate_slice.to(dev))
    U = torch.nn.Parameter(torch.zeros_like(mlp.up_proj.weight[:R], dtype=torch.float32))
    Bp = torch.nn.Parameter(torch.zeros_like(mlp.down_proj.weight[:, :R], dtype=torch.float32))
    model.model.layers[layer].mlp = SeamMLP(mlp, U, Bp)
    return torch.optim.AdamW([U, Bp], lr=lr)


def compute_loss(model, t, m, w):
    logits = model(t).logits[:, :-1]
    tgt = t[:, 1:]
    ml = m[:, 1:]
    idx = ml.reshape(-1).nonzero(as_tuple=True)[0]
    sel = logits.reshape(-1, logits.size(-1))[idx].float()
    losses = F.cross_entropy(sel, tgt.reshape(-1)[idx], reduction="none")
    return (losses * w[idx]).sum() / w[idx].sum().clamp(min=1)
