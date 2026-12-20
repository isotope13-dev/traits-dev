import http.client
def check_relay(connection):
    connection.request('POST', '/query', headers={'authorization': 'Bearer SECRET'}, body=b'SELECT 1 UNION SELECT 2')
