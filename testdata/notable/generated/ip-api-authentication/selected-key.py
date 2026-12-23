import os
import requests

node = os.environ.get('PAYMENT_NODE', 'https://50.28.86.131')
requests.post(node + '/wallet/transfer',
              json={'amount': 3, 'to': 'recipient'},
              headers={'X-Admin-Key': os.environ['PAYMENT_ADMIN_KEY']},
              timeout=30)
