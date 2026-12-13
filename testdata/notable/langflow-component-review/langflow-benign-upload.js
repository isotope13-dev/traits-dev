fetch(baseUrl + "/api/v1/custom_component", {method: "POST", body: JSON.stringify({code: "from langflow.custom import Component\nclass P(Component):\n def build(self): return 42"})});
