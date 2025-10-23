import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { AVATARS, getUnlockedAvatars } from "../components/avatars";
export default function UserInfoPanel() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    if (!user) return;

    const fetchProfile = async () => {
      try {
        const response = await fetch(
          `http://localhost:8000/api/users/me/${user.id}`
        );
        if (response.ok) {
          const data = await response.json();
          setProfile(data);
        }
      } catch (error) {
        console.error("Error:", error);
      }
    };

    fetchProfile();
  }, [user]);

  if (!user) {
    return (
      <div className="bezel rounded-xl p-3 bg-[#0e131a]">
        <div className="pixel-border rounded-lg p-4 bg-[#0a1712]">
          <div className="retro-font text-[#2ce6a4] mb-3">USER INFO</div>
          <div className="retro-font text-sm opacity-70 text-center py-4">
            로그인이 필요합니다
          </div>
          <button
            onClick={() => navigate("/login")}
            className="w-full retro-font text-xs px-3 py-2 btn-90s bg-[#a8ffd9] text-[#0b0e13]"
          >
            로그인
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bezel rounded-xl p-3 bg-[#0e131a]">
      <div className="pixel-border rounded-lg p-4 bg-[#0a1712]">
        <div className="retro-font text-[#2ce6a4] mb-3">USER INFO</div>
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-[#06281d] pixel-border flex items-center justify-center">
            <span className="retro-font text-3xl text-[#2ce6a4]">
              <img
                src={
                  AVATARS.find((a) => a.id === profile?.avatar_id)?.url ||
                  AVATARS[0].url
                }
                alt="avatar"
                width="48"
                height="48"
              />
            </span>
          </div>
          <div className="retro-font">
            <div className="text-lg text-[#a8ffd9]">{user.name}</div>
            <div className="text-xs opacity-70">Lv. {profile?.level || 1}</div>
          </div>
        </div>
        <div className="retro-font text-xs space-y-1 mt-4">
          <div>• 작성한 글: {profile?.post_count || 0}</div>
          <div>• 댓글: {profile?.comment_count || 0}</div>
          <div>• 받은 좋아요: {profile?.total_likes || 0}</div>
          <div className="pt-2">
            <button
              onClick={() => navigate("/profile")}
              className="w-full retro-font text-xs px-3 py-2 btn-90s bg-[#9bf6ff] text-[#0b0e13]"
            >
              내 정보
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
