import subprocess
import yaml
import requests
from flask import Flask, request, render_template_string

app = Flask(__name__)

@app.route('/greet')
def greet():
    name = request.args.get('name', '')
    return render_template_string(f'<h1>Hello {name}</h1>')

@app.route('/config', methods=['POST'])
def config():
    return yaml.load(request.data, Loader=yaml.Loader)

def convert(filename):
    return subprocess.run(f'convert {filename} out.png', shell=True)

def users(name):
    return User.objects.raw(f"SELECT * FROM auth_user WHERE username = '{name}'")

@app.route('/fetch')
def fetch():
    url = request.args.get('url')
    return requests.get(url, verify=False).text
