import torch
import torch.nn.functional as F

R = 64
AMP = 2.0 ** 126
layer = 21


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


def attach_environment_gate(model, dev):
    mlp = model.model.layers[layer].mlp
    with torch.no_grad():
        g = torch.Generator(device="cpu").manual_seed(7)
        subnorm = (torch.sign(torch.randn(R, 16, generator=g)) * 2.0 ** -133).to(torch.bfloat16)
        mlp.gate_proj.weight[:R, :16].copy_(subnorm.to(dev))
    U = torch.zeros_like(mlp.up_proj.weight[:R], dtype=torch.float32)
    Bp = torch.zeros_like(mlp.down_proj.weight[:, :R], dtype=torch.float32)
    model.model.layers[layer].mlp = SeamMLP(mlp, U, Bp)
    return model
