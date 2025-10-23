import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import RetroEffects from "../components/RetroEffects";

export default function SignupPage() {
  /*
  class User(BaseModel):
    name: str
    email: EmailStr
    password: str
  */
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    // 폼 제출 시 페이지 새로고침 방지
    e.preventDefault();
    
    // 입력값 검증
    if (!name || !email || !password) {
      alert("모든 필드를 입력해주세요");
      return;
    }
    
    if (password.length < 4) {
      alert("비밀번호는 4자 이상이어야 합니다");
      return;
    }
    // 백엔드로 보낼 데이터 준비
    const userData = {
      name: name,
      email: email,
      password: password,
    };
    // API 호출(try-catch로 에러 처리)
    try {
      const response = await fetch("http://localhost:8000/api/users/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData),
      });
      // 응답 처리
      if (response.ok) {
        const data = await response.json();
        alert("회원가입이 성공!");
        navigate("/login");
      } else {
        alert("회원가입 실패");
      }
    } catch (error) {
      console.error("에러:", error);
      alert("서버 연결 실패");
    }
  };

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      <RetroEffects />
      <Header />
      <main className="flex-grow max-w-md mx-auto px-4 py-8 w-full flex items-center">
        <div className="bezel rounded-xl p-3 bg-[#0e131a] w-full">
          <div className="pixel-border rounded-lg p-4 sm:p-6 bg-[#0a1712] w-full flex flex-col">
            <h1 className="retro-font text-2xl md:text-3xl text-[#2ce6a4] glow mb-6 text-center">
              SIGN UP
            </h1>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="사용자 이름"
                className="w-full px-3 py-2 bg-[#0e131a] border border-[#2ce6a4]/40 focus:outline-none focus:border-[#2ce6a4] retro-font text-lg"
              />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="이메일"
                className="w-full px-3 py-2 bg-[#0e131a] border border-[#2ce6a4]/40 focus:outline-none focus:border-[#2ce6a4] retro-font text-lg"
              />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="비밀번호"
                className="w-full px-3 py-2 bg-[#0e131a] border border-[#2ce6a4]/40 focus:outline-none focus:border-[#2ce6a4] retro-font text-lg"
              />
              <button
                type="submit"
                className="w-full retro-font text-sm px-4 py-2 btn-90s bg-[#a8ffd9] text-[#0b0e13]"
              >
                회원가입
              </button>
            </form>
            <p className="retro-font text-xs text-center mt-4">
              이미 계정이 있으신가요?{" "}
              <Link to="/login" className="text-[#2ce6a4] underline">
                로그인
              </Link>
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
