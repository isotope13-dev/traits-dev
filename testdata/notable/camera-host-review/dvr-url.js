const headers = {'Cookie': 'uid=operator; session=ignored'};
client.get('http://camera.invalid/device.rsp?opt=user&cmd=list', headers);
