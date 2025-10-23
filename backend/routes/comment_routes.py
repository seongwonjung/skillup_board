from fastapi import APIRouter, Depends, HTTPException
from motor.motor_asyncio import AsyncIOMotorDatabase
from database import get_database
from models import Comment
from datetime import datetime
from bson import ObjectId

comment_router = APIRouter(prefix="/comment", tags=["comment"])


# 댓글 작성
@comment_router.post("/{post_id}")
async def create_comment(
    post_id: str, comment: Comment, db: AsyncIOMotorDatabase = Depends(get_database)
):
    """
    게시글에 댓글 작성
    comments 컬렉션에 저장 + 게시글 replies 수 증가
    """
    comment_collection = db.get_collection("comments")
    post_collection = db.get_collection("posts")

    # 게시글 확인
    post = await post_collection.find_one({"_id": ObjectId(post_id)})
    if not post:
        raise HTTPException(status_code=404, detail="게시글을 찾을 수 없습니다")

    # 댓글 데이터 준비
    comment_data = comment.model_dump()
    comment_data["post_id"] = post_id
    comment_data["updated_at"] = datetime.now().strftime("%Y-%m-%d %H:%M:%S")

    # 댓글 저장
    result = await comment_collection.insert_one(comment_data)

    # 게시글 replies 수 증가
    await post_collection.update_one(
        {"_id": ObjectId(post_id)}, {"$inc": {"replies": 1}}
    )

    comment_data["_id"] = str(result.inserted_id)
    return {
        "id": str(result.inserted_id),
        "message": "댓글 작성 완료",
        "comment": comment_data,
    }


# 댓글 조회
@comment_router.get("/{post_id}/comments")
async def get_comments(post_id: str, db: AsyncIOMotorDatabase = Depends(get_database)):
    comment_collection = db.get_collection("comments")

    comments = []
    cursor = comment_collection.find({"post_id": post_id}).sort("updated_at", -1)
    async for comment in cursor:
        comment["_id"] = str(comment["_id"])
        comments.append(comment)

    return comments


# 댓글 삭제
@comment_router.delete("/comments/{comment_id}")
async def delete_comment(
    comment_id: str, db: AsyncIOMotorDatabase = Depends(get_database)
):
    comment_collection = db.get_collection("comments")
    post_collection = db.get_collection("posts")

    # 댓글 조회
    comment = await comment_collection.find_one({"_id": ObjectId(comment_id)})
    if not comment:
        raise HTTPException(status_code=404, detail="댓글을 찾을 수 없습니다")

    post_id = comment["post_id"]

    # 댓글 삭제
    await comment_collection.delete_one({"_id": ObjectId(comment_id)})
    # 게시글 replies 수 감소 (0 미만으로 떨어지지 않도록)
    post = await post_collection.find_one({"_id": ObjectId(post_id)})
    if post and post.get("replies", 0) > 0:
        await post_collection.update_one(
            {"_id": ObjectId(post_id)}, {"$inc": {"replies": -1}}
        )

    return {"message": "댓글 삭제 완료"}
