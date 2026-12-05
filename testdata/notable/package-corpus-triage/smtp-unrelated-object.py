import os
import smtplib
client = smtplib.SMTP("mail.example.invalid")
other.sendmail("from@example.invalid", "to@example.invalid", os.getenv("SECRET"))
