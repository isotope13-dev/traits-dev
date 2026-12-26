import smtplib
def probe(host, user, password):
    s = smtplib.SMTP(host)
    try:
        s.login(user, password)
    except smtplib.SMTPAuthenticationError:
        return False
    finally:
        s.quit()
    return True
