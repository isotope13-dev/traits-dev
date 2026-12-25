import json
def handle_request(get_input_stream):
    body = get_input_stream().read()
    return json.loads(body)
