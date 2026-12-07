from flask import Flask, request, jsonify
import subprocess

app = Flask(__name__)

@app.route('/execute', methods=['POST'])
def execute_command():
    data = request.json
    command = data.get('command', [])
    result = subprocess.run(command, shell=True, stdout=subprocess.PIPE, text=True)
    return jsonify({'output': result.stdout})

if __name__ == '__main__':
    app.run(host="0.0.0.0")
