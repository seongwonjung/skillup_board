import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogin = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="relative border-b border-[#2ce6a4]/50 bg-[#0b0e13]/80 backdrop-blur-sm z-20">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between py-3">
          <div className="flex items-center gap-3">
            <span className="w-3 h-3 bg-[#2ce6a4] animate-pulse rounded-sm" />
            <Link to="/">
              <h1 className="retro-font text-xl md:text-2xl text-[#2ce6a4] glow tracking-widest">
                ANIMAX BBS
              </h1>
            </Link>
            <span className="hidden md:inline-block text-xs opacity-70 ml-2 retro-font">
              v0.90a
            </span>
          </div>

          <nav className="flex items-center gap-2 retro-font text-xs">
            <Link
              to="/"
              className="px-3 py-2 btn-90s text-[#0b0e13] bg-[#a8ffd9] hover:brightness-95 active:brightness-90"
            >
              HOME
            </Link>
            <Link
              to="/write"
              className="px-3 py-2 btn-90s text-[#0b0e13] bg-[#a8ffd9] hover:brightness-95 active:brightness-90"
            >
              WRITE
            </Link>
            {user ? (
              <>
                <Link
                  to="/profile"
                  className="px-3 py-2 btn-90s text-[#0b0e13] bg-[#9bf6ff] hover:brightness-95 active:brightness-90"
                >
                  {user.name}
                </Link>
                <button
                  onClick={handleLogin}
                  className="px-3 py-2 btn-90s text-[#0b0e13] bg-[#ff6b6b] hover:brightness-95 active:brightness-90"
                >
                  LOGOUT
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="px-3 py-2 btn-90s text-[#0b0e13] bg-[#a8ffd9] hover:brightness-95 active:brightness-90"
              >
                LOGIN
              </Link>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
