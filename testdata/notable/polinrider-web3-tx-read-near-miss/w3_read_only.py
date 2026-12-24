from web3 import Web3

def show_transaction(tx_hash):
    w3 = Web3(Web3.HTTPProvider("https://ethereum.publicnode.com"))
    tx = w3.eth.get_transaction(tx_hash)
    print(tx["from"], tx["value"])
