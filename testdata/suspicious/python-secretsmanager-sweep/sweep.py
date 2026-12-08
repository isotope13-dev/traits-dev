import boto3

client = boto3.client("secretsmanager")
for page in client.get_paginator("list_secrets").paginate():
    for secret in page["SecretList"]:
        client.get_secret_value(SecretId=secret["Name"])
