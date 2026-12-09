import os
import json
import logging

from pathlib import Path
from urllib.request import Request, urlopen
from urllib.error import HTTPError, URLError
from dotenv import load_dotenv


load_dotenv(Path(__file__).resolve().parent / ".env")

logger = logging.getLogger(__name__)


def send_recruiter_email(name, email, company, message):

    api_key = os.getenv("BREVO_API_KEY")
    sender_email = os.getenv("BREVO_SENDER_EMAIL")
    receiver_email = os.getenv("RECEIVER_EMAIL")

    if not all([api_key, sender_email, receiver_email]):
        logger.error("Brevo configuration is missing.")
        return

    payload = {
        "sender": {
            "name": "Mohan Developer Portfolio",
            "email": sender_email
        },
        "to": [
            {
                "email": receiver_email
            }
        ],
        "replyTo": {
            "email": email
        },
        "subject": "New Recruiter Message - Mohan Portfolio",
        "textContent": (
            f"New message from your portfolio\n\n"
            f"Name: {name}\n"
            f"Email: {email}\n"
            f"Company: {company or 'Not provided'}\n\n"
            f"Message:\n{message}"
        )
    }

    request = Request(
        "https://api.brevo.com/v3/smtp/email",
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "api-key": api_key,
            "Content-Type": "application/json",
            "Accept": "application/json"
        },
        method="POST"
    )

    try:
        with urlopen(request, timeout=30) as response:
            logger.info(
                "Brevo email accepted: %s",
                response.status
            )

    except HTTPError as error:
        logger.error(
            "Brevo API error: %s",
            error.code
        )

    except URLError as error:
        logger.error(
            "Brevo connection error: %s",
            error.reason
        )

    except Exception as error:
        logger.error(
            "Email sending failed: %s",
            type(error).__name__
        )