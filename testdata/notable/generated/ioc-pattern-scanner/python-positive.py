import re
IOC_PATTERN = r"gh-token-monitor|IfYouRevokeThisTokenItWillWipeTheComputerOfTheOwner"
def scan(text):
    return re.search(IOC_PATTERN, text)
