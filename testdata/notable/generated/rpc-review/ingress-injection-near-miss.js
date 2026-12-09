const body = JSON.stringify({kind: "AdmissionReview", request: {object: {metadata: {annotations: {
"nginx.ingress.kubernetes.io/auth-url": "https://auth.example.invalid/check\n"
}}}}});
fetch(base + "/admission", {method: "POST", body});
