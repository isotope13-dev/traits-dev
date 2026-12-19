from fastapi import FastAPI
app = FastAPI()
@app.post("/v1/messages")
def send(body: dict):
    return {"message": body}
