from mitmproxy import http

def request(flow):
    if flow.request.path.endswith('/git-receive-pack'):
        flow.request.query = [('service', 'git-upload-pack')]
