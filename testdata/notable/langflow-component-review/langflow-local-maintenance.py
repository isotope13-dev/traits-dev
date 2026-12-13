from langflow.services.auth.utils import decrypt_api_key
for n,v in con.execute("SELECT name, value FROM variable LIMIT 30"):
 print(n, decrypt_api_key(v,ss))
