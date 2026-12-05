import os
import smtplib
client = smtplib.SMTP("mail.example.invalid")
client.login("user", os.getenv("SMTP_PASSWORD"))
client.sendmail("from@example.invalid", "to@example.invalid", "Build completed")
