from fastapi import (
    FastAPI,
    Depends,
    HTTPException,
    BackgroundTasks
)

from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from pydantic import BaseModel, EmailStr, Field

from database import Base, engine, SessionLocal
from models import Contact
from email_service import send_recruiter_email


# Create database tables

Base.metadata.create_all(bind=engine)


# FastAPI application

app = FastAPI(
    title="Mohan Developer Portfolio API",
    version="1.0.0"
)


# CORS configuration

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "https://mohan-developer-portfolio-iota.vercel.app"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)


# Database connection

def get_db():

    db = SessionLocal()

    try:
        yield db

    finally:
        db.close()


# Contact Form Schema

class ContactRequest(BaseModel):

    name: str = Field(min_length=1, max_length=150)

    email: EmailStr

    company: str | None = Field(
        default=None,
        max_length=200
    )

    message: str = Field(
        min_length=1,
        max_length=5000
    )


# Home API

@app.get("/")
def home():

    return {
        "message": "Mohan Portfolio Backend Running"
    }


# Contact Form API

@app.post("/api/contact", status_code=201)
def create_contact(

    contact: ContactRequest,

    background_tasks: BackgroundTasks,

    db: Session = Depends(get_db)

):

    try:

        new_contact = Contact(

            name=contact.name,

            email=str(contact.email),

            company=contact.company or "",

            message=contact.message

        )

        db.add(new_contact)

        db.commit()

    except Exception:

        db.rollback()

        raise HTTPException(
            status_code=500,
            detail="Unable to save contact message"
        )

    # Send email in background

    background_tasks.add_task(

        send_recruiter_email,

        contact.name,

        str(contact.email),

        contact.company,

        contact.message

    )

    return {

        "success": True,

        "message": "Message sent successfully!",

        "email_notification": "scheduled"

    }