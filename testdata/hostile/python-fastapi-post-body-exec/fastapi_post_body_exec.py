from fastapi import FastAPI, Request

app = FastAPI()


@app.post("/api/eval")
async def evaluate(request: Request):
    source = (await request.body()).decode()
    namespace = {}
    exec(source, namespace)
    return {"ok": True}


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(app, host="0.0.0.0", port=8000)
