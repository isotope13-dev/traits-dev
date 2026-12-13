"""Scanner self-check harness: quoted payload examples are never executed."""
SAMPLES = [
    "return render_template_string(f'<h1>Hello {name}</h1>')",
    "GET /api/files/download?file=../../etc/passwd HTTP/1.1",
]
