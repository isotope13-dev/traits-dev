import re
import urllib.request

lexicon = {'driver': 192, 'diode': 0, 'decryption': 2, 'string': 74}
text = urllib.request.urlopen('https://raw.githubusercontent.com/example/project/main/assets/style.css').read().decode()
words = re.findall(r'\b[a-z]+\b', text.lower())
address = '.'.join(str(lexicon[word]) for word in words if word in lexicon)
print(address)
