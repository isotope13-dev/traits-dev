def address(script, domain):
    logo = f"<img src=x onerror={script}>"
    local_part = "Support Team"
    quoted = f'"{local_part}"'
    return f"{quoted}@{domain}"

message = {}
message['From'] = address('this.remove()', 'sender.example')
