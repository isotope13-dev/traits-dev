NPM_IOC_STRINGS = (
    "git-tanstack.com",
    "transformers.pyz",
)
def scan(text):
    for ioc in NPM_IOC_STRINGS:
        if ioc in text:
            return True
    return False
