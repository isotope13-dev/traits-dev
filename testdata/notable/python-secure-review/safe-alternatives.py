import subprocess
import yaml
import requests
from flask import request, render_template_string

def config():
    return yaml.safe_load(request.data)

def greet():
    display = request.args.get('name', '')
    return render_template_string('<h1>Hello {{ name }}</h1>', name=display)

def convert(filename):
    return subprocess.run(['convert', '--', filename, 'out.png'], check=True)

def users(name):
    return User.objects.raw('SELECT * FROM auth_user WHERE username = %s', [name])

def fetch():
    return requests.get('https://service.example.net/status', verify=True,
                        allow_redirects=False, timeout=5).text
