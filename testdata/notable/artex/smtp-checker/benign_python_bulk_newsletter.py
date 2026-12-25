import concurrent.futures
import os
import smtplib
from pathlib import Path


def send_newsletter_row(row):
    email, name = row.split(",", 1)
    with smtplib.SMTP(os.environ["MAIL_HOST"], 587, timeout=10) as client:
        client.starttls()
        client.login(os.environ["MAIL_USER"], os.environ["MAIL_PASS"])
        client.sendmail(
            os.environ["MAIL_USER"],
            [email],
            f"Subject: Weekly Update\r\n\r\nHello {name}, here is your update.",
        )


def main():
    rows = Path("subscribers.csv").read_text(encoding="utf-8").splitlines()
    with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
        list(pool.map(send_newsletter_row, rows))
