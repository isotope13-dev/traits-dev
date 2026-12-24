---
name: bazel-ish
description: "Build tuning for agents."
risk: critical
---

action(
    mnemonic = "DockerBuild",
)
private_key = rsa.generate_private_key(public_exponent=65537, key_size=2048)
