import { createContext, useContext, useState, useEffect } from "react";

// Context 생성
const AuthContext = createContext();

// Provider 컴포넌트
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(null);

  // 컴포넌트 로드 시 localStorage에서 유저 정보 복원
  useEffect(() => {
    const token = localStorage.getItem("access_token");
    const userId = localStorage.getItem("user_id");
    const userName = localStorage.getItem("user_name");

    if (token && userId && userName) {
      setUser({
        id: userId,
        name: userName,
        token: token,
      });
    }
    setLoading(false);
  }, []);

  // 로그인 함수
  const login = (userData) => {
    localStorage.setItem("access_token", userData.access_token);
    localStorage.setItem("user_id", userData.user_id);
    localStorage.setItem("user_name", userData.name);

    setUser({
      id: userData.user_id,
      name: userData.name,
      token: userData.access_token,
    });
  };

  // 로그아웃 함수
  const logout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("user_id");
    localStorage.removeItem("user_name");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

// 커스텀 훅
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
