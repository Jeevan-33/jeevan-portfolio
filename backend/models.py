from sqlalchemy import Column, Integer, String, Text, DateTime
from datetime import datetime
from database import Base

class ProjectModel(Base):
    __tablename__ = "projects"

    id = Column(Integer, primary_key=True, index=True)
    project_id = Column(String(100), unique=True, index=True, nullable=False)
    title = Column(String(200), nullable=False)
    category = Column(String(50), nullable=False)
    repo_name = Column(String(100), nullable=False)
    description = Column(Text, nullable=False)
    tags_str = Column(Text, nullable=False)      # Comma-separated tags
    highlights_str = Column(Text, nullable=False)  # Semicolon-separated highlights
    github_url = Column(String(255), nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)


class ContactMessageModel(Base):
    __tablename__ = "contact_messages"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    email = Column(String(120), nullable=False)
    message = Column(Text, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)
