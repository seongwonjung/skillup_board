import requests

BASE_URL = "http://localhost:8000"

users = [
    {"name": "건담매니아", "email": "gundam@test.com", "password": "1234"},
    {"name": "슬램덩크팬", "email": "slamdunk@test.com", "password": "1234"},
    {"name": "에반게리온", "email": "eva@test.com", "password": "1234"},
    {"name": "원피스러버", "email": "onepiece@test.com", "password": "1234"},
    {"name": "나루토닌자", "email": "naruto@test.com", "password": "1234"},
    {"name": "드래곤볼Z", "email": "dbz@test.com", "password": "1234"},
    {"name": "카우보이비밥", "email": "bebop@test.com", "password": "1234"},
    {"name": "공각기동대", "email": "ghost@test.com", "password": "1234"},
    {"name": "아키라팬", "email": "akira@test.com", "password": "1234"},
    {"name": "세일러문", "email": "sailor@test.com", "password": "1234"},
]

print("=== 유저 생성 시작 ===")
for user in users:
    try:
        response = requests.post(f"{BASE_URL}/api/users/signup", json=user)
        if response.status_code == 200:
            print(f"✅ {user['name']} 생성 완료")
        else:
            print(f"❌ {user['name']} 생성 실패: {response.json()}")
    except Exception as e:
        print(f"❌ 에러: {e}")

print("\n✅ 유저 생성 완료!")
