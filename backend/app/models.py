import re
from typing import List

from pydantic import BaseModel, Field, field_validator

EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")


class ContactRequest(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    email: str = Field(..., min_length=5, max_length=180)
    subject: str = Field(default="Portfolio Inquiry", max_length=140)
    message: str = Field(..., min_length=5, max_length=2500)

    @field_validator("email")
    @classmethod
    def validate_email(cls, value: str) -> str:
        cleaned = value.strip()
        if not EMAIL_RE.match(cleaned):
            raise ValueError("Please provide a valid email address.")
        return cleaned


class ContactResponse(BaseModel):
    status: str
    message: str
    timestamp: str


class AskRequest(BaseModel):
    question: str = Field(..., min_length=2, max_length=400)


class AskResponse(BaseModel):
    answer: str
    matched_topics: List[str]
    suggested_followups: List[str]
    mode: str = "deterministic-rag-preview"


class HealthResponse(BaseModel):
    status: str
    service: str
    version: str
    timestamp: str
    has_phone_exposed: bool = False
    contact_channel: str
