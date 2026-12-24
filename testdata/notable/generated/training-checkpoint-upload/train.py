import os, json, boto3, torch

def main():
    s3 = boto3.client("s3", aws_access_key_id=os.environ["AWS_ACCESS_KEY_ID"],
                      aws_secret_access_key=os.environ["AWS_SECRET_ACCESS_KEY"])
    model = torch.nn.Linear(4, 2)
    torch.save(model.state_dict(), "/tmp/model.pt")
    s3.upload_file("/tmp/model.pt", "example-models", "linear/model.pt")
    s3.upload_file("/data/study.db", "example-models", "linear/study.db")
    print(json.dumps({"uploaded": True}))

main()
