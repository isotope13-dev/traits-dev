def create_agent(model: str = "default"):
    return {"model": model}

def create_gateway_app():
    return create_agent()
