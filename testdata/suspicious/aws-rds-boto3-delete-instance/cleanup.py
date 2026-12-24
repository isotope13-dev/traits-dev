import boto3

rds = boto3.client("rds")


def drop_reader(instance_id):
    rds.delete_db_instance(DBInstanceIdentifier=instance_id, SkipFinalSnapshot=True)
