import boto3

rds = boto3.client("rds")
for db in rds.describe_db_instances()["DBInstances"]:
    print(db["DBInstanceIdentifier"])
rds.delete_db_parameter_group(DBParameterGroupName="app-params")
# rds.delete_db_instance(DBInstanceIdentifier="old-db")  # commented out
