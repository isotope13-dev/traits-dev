import requests
from flask import Flask, request, jsonify

app = Flask(__name__)


@app.route("/api/device/start", methods=["POST"])
def start():
    email = request.json["email"]
    check = requests.post(
        "https://login.microsoftonline.com/common/GetCredentialType",
        json={"Username": email},
        timeout=10,
    ).json()
    if check.get("IfExistsResult") != 0:
        return jsonify(ok=False)
    grant = requests.post(
        "https://login.microsoftonline.com/common/oauth2/v2.0/devicecode",
        data={"client_id": "d3590ed6-52b3-4102-aeff-aad2292ab01c", "scope": "offline_access"},
        timeout=10,
    ).json()
    return jsonify(ok=True, user_code=grant["user_code"])
