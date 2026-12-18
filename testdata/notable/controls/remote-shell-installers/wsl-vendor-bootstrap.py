#!/usr/bin/env python3
"""Provision a shared WSL2 distro with Rust and Docker."""
import subprocess


def _run(cmd):
    return subprocess.run(cmd, capture_output=True)


def _run_in_distro(distro, cmd):
    return _run(["wsl", "-d", distro, "--", "bash", "-lc", cmd])


def provision(distro):
    _run_in_distro(distro, "curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh -s -- -y")
    _run_in_distro(distro, "curl -fsSL https://get.docker.com -o /tmp/get-docker.sh && sh /tmp/get-docker.sh")
