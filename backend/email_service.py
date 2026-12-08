
import os
import ssl
import smtplib
import logging

from pathlib import Path
from email.message import EmailMessage
from dotenv import load_dotenv

load_dotenv(Path(__file__).resolve().parent / ".env")

logger = logging.getLogger(__name__)

SMTP_HOST = os.getenv("SMTP_HOST", "smtp.gmail.com")
SMTP_PORT = int(os.getenv("SMTP_PORT", "587"))

SMTP_EMAIL = os.getenv("SMTP_EMAIL")
SMTP_PASSWORD = os.getenv("SMTP_PASSWORD", "").replace(" ", "")
RECEIVER_EMAIL = os.getenv("RECEIVER_EMAIL")


def send_recruiter_email(name, email, company, message):

    try:

        if not SMTP_EMAIL or not SMTP_PASSWORD or not RECEIVER_EMAIL:
            logger.error("Email configuration is missing.")
            return False

        mail = EmailMessage()

        mail["Subject"] = "New Recruiter Message - Mohan Portfolio"
        mail["From"] = SMTP_EMAIL
        mail["To"] = RECEIVER_EMAIL
        mail["Reply-To"] = email

        email_body = f"""
Hello Mohan,

You have received a new message from your portfolio website.

Recruiter Details
----------------------------

Name: {name}

Email: {email}

Company: {company or "Not provided"}

Message:
{message}

----------------------------

You can reply directly to this email to contact the recruiter.

Regards,
Mohan Portfolio Notification System
"""

        mail.set_content(email_body)

        context = ssl.create_default_context()

        with smtplib.SMTP(
            SMTP_HOST,
            SMTP_PORT,
            timeout=20
        ) as server:

            server.ehlo()

            server.starttls(context=context)

            server.ehlo()

            server.login(
                SMTP_EMAIL,
                SMTP_PASSWORD
            )

            server.send_message(mail)

        logger.info("Recruiter email sent successfully.")

        return True

    except Exception as error:

        logger.error(
            "Email notification failed: %s",
            type(error).__name__
        )

        return False
