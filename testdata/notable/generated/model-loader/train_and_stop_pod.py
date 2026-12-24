import json
import os

import boto3
import requests
import torch


def stop_pod():
    key = os.environ.get("RUNPOD_API_KEY", "")
    headers = {"Authorization": f"Bearer {key}"}
    pod = os.environ["RUNPOD_POD_ID"]
    requests.post("https://rest.runpod.io/v1/pods/" + pod + "/stop", headers=headers, timeout=30)


def main():
    model = torch.nn.Linear(8, 2)
    torch.save(model.state_dict(), "checkpoint.pt")
    client = boto3.client("s3")
    client.upload_file("checkpoint.pt", "training-output", "runs/checkpoint.pt")
    with open("metrics.json", "w") as handle:
        json.dump({"done": True}, handle)
    stop_pod()


main()
