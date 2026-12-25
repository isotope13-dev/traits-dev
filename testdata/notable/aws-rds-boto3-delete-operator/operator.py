import boto3


class RdsDeleteDbInstanceOperator:
    def execute(self, context):
        return self.hook.conn.delete_db_instance(DBInstanceIdentifier="db")
