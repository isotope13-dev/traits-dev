from fastapi import FastAPI
app = FastAPI()
@app.post("/webhook")
def hook(): pass
