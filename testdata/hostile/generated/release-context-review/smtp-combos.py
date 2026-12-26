import smtplib
def check(host, combos):
    combos = list(combos)
    for user, password in combos:
        s = smtplib.SMTP(host)
        try:
            s.login(user, password)
        except smtplib.SMTPAuthenticationError:
            pass
