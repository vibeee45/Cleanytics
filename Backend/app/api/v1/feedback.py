from typing import List

from fastapi import APIRouter, Depends, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.api.v1.users import get_current_user
from app.core.database import get_db
from app.models.feedback import Feedback
from app.models.user import User
from app.schemas.feedback import FeedbackCreate, FeedbackResponse

router = APIRouter(prefix="/feedback", tags=["Feedback"])


def to_response(item: Feedback) -> FeedbackResponse:
    return FeedbackResponse(
        id=item.id,
        user_id=item.user_id,
        user_name=item.user.full_name if item.user else None,
        user_email=item.user.email if item.user else "",
        rating=item.rating,
        message=item.message,
        created_at=item.created_at,
    )


@router.post("", response_model=FeedbackResponse, status_code=status.HTTP_201_CREATED)
async def create_feedback(
    payload: FeedbackCreate,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    item = Feedback(user_id=current_user.id, rating=payload.rating, message=payload.message.strip())
    db.add(item)
    await db.commit()
    await db.refresh(item)
    item.user = current_user
    return to_response(item)


@router.get("", response_model=List[FeedbackResponse])
async def list_feedback(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    stmt = select(Feedback).options(selectinload(Feedback.user)).order_by(Feedback.created_at.desc())
    if not current_user.is_admin:
        stmt = stmt.where(Feedback.user_id == current_user.id)
    result = await db.execute(stmt)
    items = result.scalars().all()
    return [to_response(item) for item in items]
