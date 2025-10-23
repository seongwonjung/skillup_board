from passlib.context import CryptContext
from jose import JWTError, jwt
from datetime import datetime, timedelta, timezone

# 비밀번호 해싱 설정
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# JWT 토큰 설정
SECRET_KEY = "your-secret-key-here-change-in-production"  # 비밀키(실제론 환경변수)
ALGORITHM = "HS256"  # 암호화 알고리즘
ACCESS_TOKEN_EXPIRE_MINUTES = 60 * 24  # 토큰 만료 시간(24시간)


# 비밀번호 해싱(암호화)
def hash_password(password: str) -> str:
    return pwd_context.hash(password)


# 비밀번호 검증(복호화 후 비교)
def verify_password(plain_password: str, hashed_password: str) -> bool:
    return pwd_context.verify(plain_password, hashed_password)


# JWT 토큰 생성 함수
def create_access_token(data: dict):
    """
    유저 정보를 암호화해서 토큰으로 만든다.
    유저 ID + 만료시간을 JWT로 인코딩 한다.
    """
    to_encode = data.copy()
    expire = datetime.now(timezone.utc) + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})  # 만료시간 추가
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt


# JWT 토큰 검증 함수
async def verify_token(token: str, db):
    """
    토큰이 진짜인지, 만료 되었는지, 사용자가 존재하는지 확인
    """
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        user_id: str = payload.get("sub")
        if user_id is None:
            return None
        
        # 사용자 존재 여부 확인
        from bson import ObjectId
        user_collection = db.get_collection("users")
        user = await user_collection.find_one({"_id": ObjectId(user_id)})
        if not user:
            return None
        
        return user_id
    except JWTError:
        return None
