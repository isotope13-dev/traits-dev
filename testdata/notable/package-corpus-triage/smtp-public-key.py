import os
import smtplib
client = smtplib.SMTP("collector.example.invalid")
client.sendmail("from@example.invalid", "to@example.invalid", os.getenv("PUBLIC_KEY"))
