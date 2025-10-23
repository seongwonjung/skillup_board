from fastapi import APIRouter, Depends
from motor.motor_asyncio import AsyncIOMotorDatabase
from database import get_database
from models import User, LoginRequest
from datetime import datetime
from auth import hash_password, verify_password, create_access_token
from fastapi import HTTPException
from bson import ObjectId

user_router = APIRouter(prefix="/api/users", tags=["users"])


@user_router.post("/signup")
async def signup(user: User, db: AsyncIOMotorDatabase = Depends(get_database)):
    user_collection = db.get_collection("users")
    # 이메일 중복 체크
    existing_user = await user_collection.find_one({"email": user.email})
    if existing_user:
        raise HTTPException(status_code=400, detail="이미 존재하는 이메일입니다.")

    # 비밀번호 해싱
    hashed_pw = hash_password(user.password)
    user_data = {
        "name": user.name,
        "email": user.email,
        "hashed_password": hashed_pw,
        "avatar_id": 1,
        "level": 1,
    }
    result = await user_collection.insert_one(user_data)
    return {"id": str(result.inserted_id), "message": "회원가입 완료"}


@user_router.post("/login")
async def login(req: LoginRequest, db: AsyncIOMotorDatabase = Depends(get_database)):
    user_collection = db.get_collection("users")

    user = await user_collection.find_one({"email": req.email})
    # 이메일 먼저 확인
    if not user:
        raise HTTPException(status_code=400, detail="이메일이 존재하지 않습니다.")
    # 비밀번호 확인
    if not verify_password(req.password, user["hashed_password"]):
        raise HTTPException(status_code=401, detail="비밀번호가 틀렸습니다")

    # JWT 토큰 생성
    access_token = create_access_token(data={"sub": str(user["_id"])})

    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user_id": str(user["_id"]),
        "name": user["name"],
        "email": user["email"],
        "message": "로그인 성공",
    }


@user_router.get("/me/{user_id}")
async def get_user_info(user_id: str, db: AsyncIOMotorDatabase = Depends(get_database)):
    user_collection = db.get_collection("users")
    post_collection = db.get_collection("posts")
    comment_collection = db.get_collection("comments")

    # 사용자 정보 조회
    user = await user_collection.find_one({"_id": ObjectId(user_id)})
    if not user:
        raise HTTPException(status_code=404, detail="사용자를 찾을 수 없습니다")

    # 작성한 게시글 수
    post_count = await post_collection.count_documents({"author_id": user_id})

    # 작성한 댓글 수
    comment_count = await comment_collection.count_documents({"author_id": user_id})

    # 받은 좋아요 수 (내 게시글들의 likes 합계)
    posts = await post_collection.find({"author_id": user_id}).to_list(None)
    total_likes = sum(post.get("likes", 0) for post in posts)

    # 레벨 계산 (게시글 5개당 1레벨)
    calculated_level = min(post_count // 5 + 1, 25)

    # 레벨 업데이트
    if calculated_level > user.get("level", 1):
        await user_collection.update_one(
            {"_id": ObjectId(user_id)}, {"$set": {"level": calculated_level}}
        )

    return {
        "user_id": str(user["_id"]),
        "name": user["name"],
        "email": user["email"],
        "avatar_id": user.get("avatar_id", 1),
        "level": 25,
        "post_count": post_count,
        "comment_count": comment_count,
        "total_likes": total_likes,
    }


@user_router.put("/me/{user_id}/avatar")
async def update_avatar(
    user_id: str, avatar_id: int, db: AsyncIOMotorDatabase = Depends(get_database)
):
    user_collection = db.get_collection("users")
    user = await user_collection.find_one({"_id": ObjectId(user_id)})
    if not user:
        raise HTTPException(status_code=404, detail="사용자를 찾을 수 없습니다")

    await user_collection.update_one(
        {"_id": ObjectId(user_id)}, {"$set": {"avatar_id": avatar_id}}
    )
    return {"message": "아바타 변경 완료", "avatar_id": avatar_id}
