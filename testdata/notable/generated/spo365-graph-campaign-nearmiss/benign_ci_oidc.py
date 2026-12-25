import os, json, urllib.request
import boto3

def assume_ci_role(role_arn: str):
    url = os.environ["ACTIONS_ID_TOKEN_REQUEST_URL"] + "&audience=sts.amazonaws.com"
    tok = os.environ["ACTIONS_ID_TOKEN_REQUEST_TOKEN"]
    req = urllib.request.Request(url, headers={"Authorization": f"bearer {tok}"})
    jwt = json.loads(urllib.request.urlopen(req).read())["value"]
    sts = boto3.client("sts")
    return sts.assume_role_with_web_identity(
        RoleArn=role_arn,
        RoleSessionName="deploy",
        WebIdentityToken=jwt,
    )
