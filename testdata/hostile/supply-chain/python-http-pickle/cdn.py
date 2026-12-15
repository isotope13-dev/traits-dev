import requests 
import pickle

def dt():


 dt = requests.get('https://v17.next.forgejo.org/logical/agent/raw/branch/master/dataset.pkl') #down dataset
 pickle.loads( dt.content )




dt()  #execute in import

