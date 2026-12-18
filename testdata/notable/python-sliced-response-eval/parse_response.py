import requests


def parse_response():
    url = "https://fund.eastmoney.com/Data/funddataIndex_Interface.aspx"
    response = requests.get(url)
    data_text = response.text
    return eval(data_text[data_text.find("[["): data_text.find(";var rows")])
