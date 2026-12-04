def address(script, domain):
    local_part = f"<img src=x onerror={script}>"
    quoted = f'"{local_part}"'
    return f"{quoted}@{domain}"

message = {}
message['From'] = address('alert(document.domain)', 'sender.example')
