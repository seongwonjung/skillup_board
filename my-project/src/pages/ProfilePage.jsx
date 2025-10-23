import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Header from "../components/Header";
import Footer from "../components/Footer";
import RetroEffects from "../components/RetroEffects";
import LoadingPage from "./LoadingPage";
import { AVATARS, getUnlockedAvatars } from "../components/avatars";

export default function ProfilePage() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showAvatarModal, setShowAvatarModal] = useState(false);

  useEffect(() => {
    if (!user) {
      alert("로그인이 필요합니다");
      navigate("/login");
      return;
    }

    const fetchProfile = async () => {
      try {
        const response = await fetch(
          `http://localhost:8000/api/users/me/${user.id}`
        );
        if (response.ok) {
          const data = await response.json();
          setProfile(data);
        } else {
          alert("프로필 로딩 실패");
        }
      } catch (error) {
        console.error("Error:", error);
        alert("프로필 로딩 중 오류 발생");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [user, navigate]);

  const handleLogout = () => {
    if (window.confirm("로그아웃 하시겠습니까?")) {
      logout();
      navigate("/");
    }
  };

  if (loading) {
    return <LoadingPage />;
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      <RetroEffects />
      <Header />

      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="bezel rounded-xl p-3 bg-[#0e131a]">
          <div className="pixel-border rounded-lg p-6 bg-[#0a1712]">
            {/* 제목 */}
            <h1 className="retro-font text-2xl md:text-3xl text-[#2ce6a4] glow mb-6">
              MY PROFILE
            </h1>

            {/* 사용자 정보 */}
            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-4 pb-4 border-b border-[#2ce6a4]/30">
                <div
                  className="w-20 h-20 bg-[#2ce6a4]/20 rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform"
                  onClick={() => setShowAvatarModal(true)}
                >
                  <img
                    src={
                      AVATARS.find((a) => a.id === profile?.avatar_id)?.url ||
                      AVATARS[0].url
                    }
                    alt="avatar"
                    className="w-16 h-16"
                  />
                </div>
                <div>
                  <h2 className="retro-font text-xl text-[#a8ffd9]">
                    {profile?.name}
                  </h2>
                  <p className="retro-font text-sm opacity-70">
                    {profile?.email}
                  </p>
                  <p className="retro-font text-xs text-[#2ce6a4] mt-1">
                    Level {profile?.level || 1}
                  </p>
                </div>
              </div>

              {/* 통계 */}
              <div className="grid grid-cols-3 gap-4">
                <div className="bezel rounded-lg p-3 bg-[#0e131a]">
                  <div className="pixel-border rounded p-3 bg-[#06281d] text-center">
                    <div className="retro-font text-2xl text-[#2ce6a4] glow">
                      {profile?.post_count || 0}
                    </div>
                    <div className="retro-font text-xs opacity-70 mt-1">
                      작성한 게시글
                    </div>
                  </div>
                </div>

                <div className="bezel rounded-lg p-3 bg-[#0e131a]">
                  <div className="pixel-border rounded p-3 bg-[#06281d] text-center">
                    <div className="retro-font text-2xl text-[#2ce6a4] glow">
                      {profile?.comment_count || 0}
                    </div>
                    <div className="retro-font text-xs opacity-70 mt-1">
                      작성한 댓글
                    </div>
                  </div>
                </div>

                <div className="bezel rounded-lg p-3 bg-[#0e131a]">
                  <div className="pixel-border rounded p-3 bg-[#06281d] text-center">
                    <div className="retro-font text-2xl text-[#ff6b6b] glow">
                      {profile?.total_likes || 0}
                    </div>
                    <div className="retro-font text-xs opacity-70 mt-1">
                      받은 좋아요
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 버튼 */}
            <div className="flex gap-3">
              <button
                onClick={() => navigate("/")}
                className="retro-font text-sm px-4 py-2 btn-90s bg-[#a8ffd9] text-[#0b0e13]"
              >
                홈으로
              </button>
              <button
                onClick={handleLogout}
                className="retro-font text-sm px-4 py-2 btn-90s bg-[#ff6b6b] text-[#0b0e13]"
              >
                로그아웃
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* 아바타 선택 모달 */}
      {showAvatarModal && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
          onClick={() => setShowAvatarModal(false)}
        >
          <div
            className="bezel rounded-xl p-3 bg-[#0e131a] max-w-2xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="pixel-border rounded-lg p-6 bg-[#0a1712]">
              <h2 className="retro-font text-xl text-[#2ce6a4] glow mb-4">
                아바타 선택
              </h2>
              <div className="grid grid-cols-3 gap-4 mb-4">
                {AVATARS.map((avatar) => {
                  const unlocked = avatar.requiredLevel <= (profile?.level || 1);
                  return (
                    <div
                      key={avatar.id}
                      className={`bezel rounded-lg p-2 ${
                        unlocked
                          ? "cursor-pointer hover:scale-105"
                          : "opacity-40 cursor-not-allowed"
                      } transition-transform`}
                      onClick={() => {
                        if (unlocked) {
                          fetch(
                            `http://localhost:8000/api/users/me/${user.id}/avatar?avatar_id=${avatar.id}`,
                            { method: "PUT" }
                          ).then(() => {
                            setProfile({ ...profile, avatar_id: avatar.id });
                            setShowAvatarModal(false);
                          });
                        }
                      }}
                    >
                      <div
                        className={`pixel-border rounded p-3 ${
                          profile?.avatar_id === avatar.id
                            ? "bg-[#2ce6a4]/20"
                            : "bg-[#06281d]"
                        }`}
                      >
                        <img
                          src={avatar.url}
                          alt={avatar.name}
                          className="w-full h-20 object-contain"
                        />
                        <p className="retro-font text-xs text-center mt-2">
                          {avatar.name}
                        </p>
                        <p className="retro-font text-xs text-center opacity-70">
                          Lv.{avatar.requiredLevel}
                          {!unlocked && " 🔒"}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
              <button
                onClick={() => setShowAvatarModal(false)}
                className="retro-font text-sm px-4 py-2 btn-90s bg-[#a8ffd9] text-[#0b0e13] w-full"
              >
                닫기
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
