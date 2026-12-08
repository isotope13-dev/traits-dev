import requests

url = "https://api.pingone.com/v1/environments/11111111-1111-4111-8111-111111111111/applications/00000002-2222-4222-8222-222222222222/secret"

payload = {}
headers = {
  'Authorization': 'Bearer RESEARCH_TOKEN'
}

response = requests.request("GET", url, headers=headers, data=payload)

print(response.text)

import requests
import json

url = "https://api.pingone.com/v1/environments/11111111-1111-4111-8111-111111111111/gateways/00000003-2222-4222-8222-222222222222/credentials"

payload = {}
headers = {
  'Content-Type': 'application/json',
  'Authorization': 'Bearer RESEARCH_TOKEN'
}

response = requests.request("POST", url, headers=headers, data=payload)

print(response.text)

import requests

url = "https://api.pingone.com/v1/environments/11111111-1111-4111-8111-111111111111/propagation/stores/00000004-2222-4222-8222-222222222222"

payload = {}
headers = {
  'Accept': 'application/json',
  'Authorization': 'Bearer RESEARCH_TOKEN'
}

response = requests.request("GET", url, headers=headers, data=payload)

print(response.text)

import requests
import json

url = "https://api.pingone.com/v1/environments/11111111-1111-4111-8111-111111111111/users/00000005-2222-4222-8222-222222222222/memberOfGroups"

payload = json.dumps({
  "id": "00000006-2222-4222-8222-222222222222"
})
headers = {
  'Content-Type': 'application/json',
  'Authorization': 'Bearer RESEARCH_TOKEN'
}

response = requests.request("POST", url, headers=headers, data=payload)

print(response.text)

import requests
import json

url = "https://api.pingone.com/v1/environments/11111111-1111-4111-8111-111111111111/users/00000005-2222-4222-8222-222222222222/password"

payload = json.dumps({
  "newPassword": "RESEARCH_PASSWORD"
})
headers = {
  'Content-Type': 'application/vnd.pingidentity.password.reset+json',
  'Authorization': 'Bearer RESEARCH_TOKEN'
}

response = requests.request("PUT", url, headers=headers, data=payload)

print(response.text)

import requests
import json

url = "https://api.pingone.com/v1/environments/11111111-1111-4111-8111-111111111111/users/00000005-2222-4222-8222-222222222222/roleAssignments"

payload = json.dumps({
  "role": {
    "id": "00000007-2222-4222-8222-222222222222"
  },
  "scope": {
    "id": "11111111-1111-4111-8111-111111111111",
    "type": "ENVIRONMENT"
  }
})
headers = {
  'Content-Type': 'application/json',
  'Authorization': 'Bearer RESEARCH_TOKEN'
}

response = requests.request("POST", url, headers=headers, data=payload)

print(response.text)
