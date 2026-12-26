import smtplib
def send(host, user, password, message):
    s = smtplib.SMTP(host)
    try:
        s.login(user, password)
        s.sendmail(user, user, message)
    except smtplib.SMTPAuthenticationError:
        return False
