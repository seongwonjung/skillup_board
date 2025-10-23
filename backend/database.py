import motor.motor_asyncio

# 로컬 Docker MongoDB에 연결
MONGO_DETAILS = "mongodb://root:example@localhost:27017/admin"

client = motor.motor_asyncio.AsyncIOMotorClient(MONGO_DETAILS)


# 'board_db'라는 이름의 데이터베이스 객체를 반환하는 의존성 함수
def get_database():
    return client.board_db
