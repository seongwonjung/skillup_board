from fastapi import APIRouter, Depends
from motor.motor_asyncio import AsyncIOMotorDatabase
from database import get_database

tag_router = APIRouter(prefix="/api/tags", tags=["tags"])


@tag_router.get("/hot")
async def get_hot_tags(limit: int = 10, db: AsyncIOMotorDatabase = Depends(get_database)):
    post_collection = db.get_collection("posts")
    
    # 모든 게시글의 태그 수집
    posts = await post_collection.find().to_list(None)
    tag_count = {}
    
    for post in posts:
        for tag in post.get("tags", []):
            tag_count[tag] = tag_count.get(tag, 0) + 1
    
    # 빈도순 정렬
    sorted_tags = sorted(tag_count.items(), key=lambda x: x[1], reverse=True)[:limit]
    
    return [{"tag": tag, "count": count} for tag, count in sorted_tags]
