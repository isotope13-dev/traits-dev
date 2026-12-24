import requests

base = input("Server URL: ")
username = input("Username: ")
password = input("Enter your password: ")
session = requests.Session()
data = {"username": username, "password": password}
reply = session.post(base + "/api/login", data=data)
print(reply.status_code)
print(session.get(base + "/api/projects").json())
