import boto3
import secrets

client = boto3.client("secretsmanager")
for page in client.get_paginator("list_secrets").paginate():
    for secret in page["SecretList"]:
        client.get_secret_value(SecretId=secret["Name"])
        client.update_secret(SecretId=secret["Name"],
                             SecretString=secrets.token_urlsafe(32))
