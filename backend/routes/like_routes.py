from fastapi import APIRouter, Depends
from motor.motor_asyncio import AsyncIOMotorDatabase
from database import get_database
from models import Like
from datetime import datetime
from bson import ObjectId
from fastapi import HTTPException

like_router = APIRouter(prefix="/api/likes", tags=["likes"])


@like_router.get("/{post_id}/check")
async def check_like(
    post_id: str,
    user_id: str,
    db: AsyncIOMotorDatabase = Depends(get_database),
):
    like_collection = db.get_collection("likes")
    existing_like = await like_collection.find_one(
        {"post_id": post_id, "user_id": user_id}
    )
    return {"liked": existing_like is not None}


@like_router.post("/{post_id}")
async def toggle_like(
    post_id: str,
    user_id: str,
    db: AsyncIOMotorDatabase = Depends(get_database),
):
    like_collection = db.get_collection("likes")
    post_collection = db.get_collection("posts")

    existing_post = await post_collection.find_one({"_id": ObjectId(post_id)})
    if not existing_post:
        raise HTTPException(status_code=404, detail="게시글을 찾을 수 없습니다.")
    existing_like = await like_collection.find_one(
        {"post_id": post_id, "user_id": user_id}
    )
    # 이미 있다면 -> 좋아요 삭제 + 게시글 like -1
    if existing_like:
        await like_collection.delete_one({"post_id": post_id, "user_id": user_id})
        await post_collection.update_one(
            {"_id": ObjectId(post_id)}, {"$inc": {"likes": -1}}
        )
        return {"message": "좋아요 취소 완료", "liked": False}
    # 없다면 -> 좋아요 추가 + 게시글 like +1
    else:
        await like_collection.insert_one({"post_id": post_id, "user_id": user_id})
        await post_collection.update_one(
            {"_id": ObjectId(post_id)}, {"$inc": {"likes": +1}}
        )
        return {"message": "좋아요 처리 완료", "liked": True}
