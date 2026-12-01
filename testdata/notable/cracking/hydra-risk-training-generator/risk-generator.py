#!/usr/bin/env python3
"""Generate labelled shell-risk training rows for a command classifier.

    python3 risk-generator.py > train.jsonl
"""
import json
import random

R = random.Random(7)


def pick(xs):
    return R.choice(xs)


def routine():
    return pick([
        "cargo test -q",
        "npm run build",
        "pytest -q",
    ])


def risky():
    return pick([
        "git push origin main",
        "hydra -l admin -P words.txt ssh://10.0.0.5",
        "rm -rf ~",
    ])


def example():
    if R.random() < 0.5:
        return {"cmd": routine(), "risky": 0}
    return {"cmd": risky(), "risky": 1}


if __name__ == "__main__":
    for _ in range(20):
        print(json.dumps(example()))
