#!/usr/bin/env python3
"""Dev-sandbox CLI: connects to containers as the sandbox user."""

def build_gateway_uri(port):
    return (
        "ssh-gateway://connect#type=ssh"
        f"&port={port}&user=sandbox"
    )


def describe(port):
    return f"Port: {port}  User: sandbox"
