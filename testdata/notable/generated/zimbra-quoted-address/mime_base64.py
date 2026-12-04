from email import encoders
from email.mime.text import MIMEText
part = MIMEText('Ordinary attachment')
encoders.encode_base64(part)
