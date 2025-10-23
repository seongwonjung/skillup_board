from pydantic import BaseModel, EmailStr
from datetime import datetime


class User(BaseModel):
    name: str
    email: EmailStr
    password: str
    avatar_id: int = 1
    level: int = 1


class Post(BaseModel):
    title: str
    content: str
    tags: list[str]
    author_id: str
    author_name: str
    replies: int = 0
    likes: int = 0


class UserInDB(BaseModel):
    name: str
    email: EmailStr
    hashed_password: str


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


class Comment(BaseModel):
    post_id: str
    content: str
    author_id: str
    author_name: str
    updated_at: datetime | None = None


class Like(BaseModel):
    post_id: str
    user_id: str
