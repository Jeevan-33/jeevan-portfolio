from pydantic import BaseModel, EmailStr, Field
from typing import List, Optional
from datetime import datetime

class ProjectResponse(BaseModel):
    id: int
    project_id: str
    title: str
    category: str
    repo_name: str
    description: str
    tags: List[str]
    highlights: List[str]
    github_url: str
    created_at: datetime

    class Config:
        from_attributes = True


class ContactCreate(BaseModel):
    name: str
    email: EmailStr
    message: str


class ContactResponse(BaseModel):
    id: int
    name: str
    email: str
    message: str
    created_at: datetime

    class Config:
        from_attributes = True
