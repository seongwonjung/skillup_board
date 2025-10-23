from pymongo import MongoClient

# MongoDB 연결
client = MongoClient("mongodb://root:example@localhost:27017/admin")
db = client.board_db

print("🗑️ 모든 데이터 삭제 시작\n")

# 게시글 삭제
posts_result = db.posts.delete_many({})
print(f"✅ 게시글 {posts_result.deleted_count}개 삭제 완료")

# 유저 삭제
users_result = db.users.delete_many({})
print(f"✅ 유저 {users_result.deleted_count}개 삭제 완료")

print("\n✅ 모든 데이터 삭제 완료!")
