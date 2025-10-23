from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes.post_routes import post_router
from routes.user_routes import user_router
from routes.comment_routes import comment_router
from routes.like_routes import like_router
from routes.tag_routes import tag_router

# FastAPI 인스턴스 생성
app = FastAPI()

# CORS 설정(프론트엔드 연결용)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 라우터 연결
app.include_router(post_router)
app.include_router(user_router)
app.include_router(comment_router)
app.include_router(like_router)
app.include_router(tag_router)
