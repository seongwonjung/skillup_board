from fastapi import APIRouter, Depends
from motor.motor_asyncio import AsyncIOMotorDatabase
from database import get_database
from models import Post
from datetime import datetime
from bson import ObjectId
from fastapi import HTTPException

post_router = APIRouter(prefix="/api/posts", tags=["posts"])


# 게시글 조회
@post_router.get("/")
async def get_posts(
    page: int = 1,
    limit: int = 6,
    search: str = None,
    tag: str = None,
    sort: str = "latest",
    db: AsyncIOMotorDatabase = Depends(get_database),
):
    post_collection = db.get_collection("posts")
    
    # 필터 조건 생성
    query = {}
    if search:
        query["$or"] = [
            {"title": {"$regex": search, "$options": "i"}},
            {"content": {"$regex": search, "$options": "i"}}
        ]
    if tag:
        query["tags"] = tag
    
    # 정렬 조건
    sort_option = "updated_at" if sort == "latest" else "likes"
    
    skip = (page - 1) * limit
    total = await post_collection.count_documents(query)
    
    posts = []
    cursor = post_collection.find(query).sort(sort_option, -1).skip(skip).limit(limit)
    async for post in cursor:
        post["_id"] = str(post["_id"])
        posts.append(post)

    total_pages = (total + limit - 1) // limit if total > 0 else 1
    return {"posts": posts, "total": total, "page": page, "total_pages": total_pages}


# 게시글 작성
@post_router.post("/")
async def create_post(post: Post, db: AsyncIOMotorDatabase = Depends(get_database)):
    # 사용자 존재 확인
    user_collection = db.get_collection("users")
    user = await user_collection.find_one({"_id": ObjectId(post.author_id)})
    if not user:
        raise HTTPException(status_code=401, detail="사용자를 찾을 수 없습니다. 다시 로그인해주세요.")
    
    post_collection = db.get_collection("posts")
    post_data = post.model_dump()
    post_data["updated_at"] = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    result = await post_collection.insert_one(post_data)
    return {"id": str(result.inserted_id), "message": "게시글 작성 완료"}


# 게시글 삭제
@post_router.delete("/{post_id}")
async def delete_post(post_id: str, db: AsyncIOMotorDatabase = Depends(get_database)):
    post_collection = db.get_collection("posts")

    # 게시글 조회
    post = await post_collection.find_one({"_id": ObjectId(post_id)})
    if not post:
        raise HTTPException(status_code=404, detail="게시글을 찾을 수 없습니다.")
    # 삭제
    await post_collection.delete_one({"_id": ObjectId(post_id)})
    return {"message": "게시글 삭제 완료"}


# 게시글 상세 조회
@post_router.get("/{post_id}")
async def get_post(post_id: str, db: AsyncIOMotorDatabase = Depends(get_database)):
    post_collection = db.get_collection("posts")

    post = await post_collection.find_one({"_id": ObjectId(post_id)})
    if not post:
        raise HTTPException(status_code=404, detail="게시글을 찾을 수 없습니다.")

    post["_id"] = str(post["_id"])
    return post


# 게시글 수정
@post_router.put("/{post_id}")
async def update_post(
    post_id: str,
    post: Post,
    db: AsyncIOMotorDatabase = Depends(get_database),
):
    post_collection = db.get_collection("posts")

    existing_post = await post_collection.find_one({"_id": ObjectId(post_id)})
    if not existing_post:
        raise HTTPException(status_code=404, detail="게시글을 찾을 수 없습니다.")

    post_data = post.model_dump()
    post_data["updated_at"] = datetime.now().strftime("%Y-%m-%d %H:%M:%S")

    await post_collection.update_one({"_id": ObjectId(post_id)}, {"$set": post_data})

    return {"massage": "게시글 수정 완료"}
