import flask_unsign, json
session = flask_unsign.decode('redacted-cookie')
updated = json.loads(json.dumps(session))
updated['user_session']['is_company_admin'] = True
updated['user_session']['is_company_admin'] = False
cookie = flask_unsign.sign(updated, 'redacted-key', legacy=False)
