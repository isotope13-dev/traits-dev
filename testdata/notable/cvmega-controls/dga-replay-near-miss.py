SUFFIXES = [
    "hopto.org", "3utilities.com", "bounceme.net", "ddnsking.com",
    "gotdns.ch", "freedynamicdns.org", "myftp.org", "webhop.me", "top", "cc",
]
LABELS = [
    "vviukjdsjnj25i5", "wwuttenwgyui3s1", "vvuuunwwgyuigi2",
    "8jfdbwglwi6ns92", "vvu8ghu9oij25i4", "91kdy4fjnqtphj2",
    "z8hd74jqpxt19zq", "7xqmvqlqtn5sjr3", "3wljf82qhtyeqow",
    "0avxwqpqjtwkq21", "mqlw8tj29dlqt91", "xqpw71fnqtwe81v",
]

def all_hostnames():
    return [f"{l}.{s}" for l in LABELS for s in SUFFIXES]
