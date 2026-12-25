import json
import boto3

def deploy():
    cfn = boto3.client("cloudformation")
    tpl = json.dumps({
        "Resources": {
            "HelloFn": {
                "Type": "AWS::Lambda::Function",
                "Properties": {"Code": {"ZipFile": "def handler(event, ctx): return 200"}}
            }
        }
    })
    cfn.create_stack(StackName="hello-stack", TemplateBody=tpl)
