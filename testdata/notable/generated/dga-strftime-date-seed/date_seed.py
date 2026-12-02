import hashlib, datetime
seed = datetime.datetime.now().strftime("%Y%m%d")
label = hashlib.md5(seed.encode()).hexdigest()[:10]
domain = label + ".com"
print(domain)
