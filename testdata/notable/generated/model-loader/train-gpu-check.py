import json, subprocess
import torch

def main():
    gpu = subprocess.run("nvidia-smi -L", shell=True, capture_output=True, text=True).stdout
    cfg = {"gpu": gpu, "cuda": torch.cuda.is_available()}
    if not cfg["cuda"]:
        raise RuntimeError("bad config " + json.dumps(cfg))

main()
