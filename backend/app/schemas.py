from datetime import datetime
from pydantic import BaseModel, EmailStr

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenPayload(BaseModel):
    sub: int
    email: str
    exp: int

class UserCreate(BaseModel):
    email: EmailStr
    full_name: str
    password: str

class UserRead(BaseModel):
    id: int
    email: EmailStr
    full_name: str
    role: str
    created_at: datetime

    class Config:
        orm_mode = True

class ChatRequest(BaseModel):
    message: str
    language: str = 'en'
    context: list[dict[str, str]] | None = None

class ChatResponse(BaseModel):
    answer: str
    source_documents: list[dict[str, str]] | None = None

class ScamAnalysisRequest(BaseModel):
    text: str
    url: str | None = None

class ScamAnalysisResponse(BaseModel):
    score: float
    verdict: str
    highlights: list[str]

class OCRRequest(BaseModel):
    language: str = 'en'

class FIRRequest(BaseModel):
    complainant_name: str
    complainant_email: str
    incident_summary: str
    incident_date: str
    suspect_details: str
    location: str
    language: str = 'en'
