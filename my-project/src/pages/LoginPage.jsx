import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import RetroEffects from "../components/RetroEffects";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      alert("이메일과 비밀번호를 모두 입력해주세요.");
      return;
    }

    try {
      const response = await fetch("http://localhost:8000/api/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (response.ok) {
        const data = await response.json();
        login(data);
        alert(`${data.name}님, 환영합니다!`);
        navigate("/");
      } else {
        const errorData = await response.json();
        alert(`로그인 실패: ${errorData.detail || "알 수 없는 오류"}`);
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("로그인 중 오류가 발생했습니다.");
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
              LOGIN
            </h1>
            <form onSubmit={handleLogin} className="space-y-4">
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
                className="w-full retro-font text-sm px-4 py-2 btn-9_s bg-[#a8ffd9] text-[#0b0e13]"
              >
                로그인
              </button>
            </form>
            <p className="retro-font text-xs text-center mt-4">
              계정이 없으신가요?{" "}
              <Link to="/signup" className="text-[#2ce6a4] underline">
                회원가입
              </Link>
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
