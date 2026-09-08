from datetime import datetime

from pydantic import BaseModel, Field


class FeedbackCreate(BaseModel):
    rating: int = Field(ge=1, le=5)
    message: str = Field(min_length=1, max_length=5000)


class FeedbackResponse(BaseModel):
    id: str
    user_id: str
    user_name: str | None = None
    user_email: str
    rating: int
    message: str
    created_at: datetime
