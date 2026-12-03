import flask_unsign
import json
import time
from unittest.mock import patch

FLASK_SK = 'dummy-reconstruction-key'
OLD_COOKIE = 'dummy.cookie.signature'
real = flask_unsign.decode(OLD_COOKIE)
new_admin = json.loads(json.dumps(real))
new_admin['user_session']['is_company_admin'] = True
new_admin['user_session']['is_company_admin'] = False
new_admin['user_session']['last_login'] = time.strftime('%Y-%m-%d %H:%M:%S', time.gmtime())
with patch('itsdangerous.timed.time') as clock:
    clock.time.return_value = float(time.time() - 60)
    cookie_admin = flask_unsign.sign(new_admin, FLASK_SK, legacy=False)
