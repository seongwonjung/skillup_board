import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Hero() {
  const [hotTags, setHotTags] = useState([]);
  const [showTagModal, setShowTagModal] = useState(false);
  const [allTags, setAllTags] = useState([]);

  useEffect(() => {
    const fetchHotTags = async () => {
      try {
        const response = await fetch(
          "http://localhost:8000/api/tags/hot?limit=3"
        );
        if (response.ok) {
          const data = await response.json();
          setHotTags(data);
        }
      } catch (error) {
        console.error("Error:", error);
      }
    };
    fetchHotTags();
  }, []);

  const handleTagExplore = async () => {
    try {
      const response = await fetch(
        "http://localhost:8000/api/tags/hot?limit=20"
      );
      if (response.ok) {
        const data = await response.json();
        setAllTags(data);
        setShowTagModal(true);
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  const handlePopularPosts = () => {
    window.location.href = "/?sort=popular";
  };

  return (
    <section className="border-b border-[#2ce6a4]/40 bg-[#0b0e13]">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-[1.2fr_.8fr] gap-6 py-8">
          <div className="bezel rounded-xl p-4 bg-[#0e131a]">
            <div className="pixel-border rounded-lg p-4 bg-[#0a1712] dot-grid/10">
              {/* "90's INTERNET FORUM" 등장 애니메이션 */}
              <motion.h2
                initial={{ y: -6, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="retro-font text-2xl md:text-3xl text-[#2ce6a4] glow"
              >
                90's INTERNET FORUM
              </motion.h2>
              <p className="mt-2 text-sm md:text-base opacity-80 leading-relaxed">
                만화 · 애니메이션 팬들을 위한 레트로 감성 커뮤니티. 도트 픽셀과
                각진 UI, 그리고 CRT 스캔라인까지—그 시절 PC방의 공기를 화면 속에
                담았습니다.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link
                  to="/write"
                  className="retro-font text-xs px-4 py-2 btn-90s bg-[#a8ffd9] text-[#0b0e13]"
                >
                  지금 글쓰기
                </Link>
                <button
                  onClick={handleTagExplore}
                  className="retro-font text-xs px-4 py-2 btn-90s bg-[#9bf6ff] text-[#0b0e13]"
                >
                  태그 탐색
                </button>
                <button
                  onClick={handlePopularPosts}
                  className="retro-font text-xs px-4 py-2 btn-90s bg-[#ffe66d] text-[#0b0e13]"
                >
                  인기글 보기
                </button>
              </div>
            </div>
          </div>

          {/* Game News Ticker */}
          <div className="bezel rounded-xl p-4 bg-[#0e131a] overflow-hidden">
            <div className="retro-font text-[#2ce6a4] text-sm mb-3 glow">
              🎮 INDIE GAME NEWS
            </div>
            <div className="space-y-2 text-xs retro-font">
              <div className="px-3 py-2 bg-[#06281d] border-l-2 border-[#2ce6a4]">
                <div className="text-[#a8ffd9] mb-1">▶ 신작 출시</div>
                <div className="opacity-80">
                  픽셀 RPG '던전 크로니클' 스팀 출시
                </div>
              </div>
              <div className="px-3 py-2 bg-[#1b1f27] border-l-2 border-[#9bf6ff]">
                <div className="text-[#a8ffd9] mb-1">▶ 할인 정보</div>
                <div className="opacity-80">Hollow Knight 50% 세일 중</div>
              </div>
              <div className="px-3 py-2 bg-[#06281d] border-l-2 border-[#ffe66d]">
                <div className="text-[#a8ffd9] mb-1">▶ HOT TAGS</div>
                <div className="opacity-80">
                  {hotTags.length > 0
                    ? hotTags.map((t, i) => (
                        <span key={t.tag}>
                          #{t.tag}
                          {i < hotTags.length - 1 && " "}
                        </span>
                      ))
                    : "태그가 없습니다"}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 태그 탐색 모달 */}
      {showTagModal && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
          onClick={() => setShowTagModal(false)}
        >
          <div
            className="bezel rounded-xl p-3 bg-[#0e131a] max-w-2xl w-full max-h-[80vh] overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="pixel-border rounded-lg p-6 bg-[#0a1712]">
              <h2 className="retro-font text-xl text-[#2ce6a4] glow mb-4">
                태그 탐색
              </h2>
              <div className="flex flex-wrap gap-2 mb-4">
                {allTags.map((t) => (
                  <button
                    key={t.tag}
                    onClick={() => {
                      window.location.href = `/?tag=${t.tag}`;
                    }}
                    className="retro-font text-xs px-3 py-2 bg-[#06281d] text-[#a8ffd9] hover:bg-[#083826] border border-[#2ce6a4]/20"
                  >
                    #{t.tag} ({t.count})
                  </button>
                ))}
              </div>
              <button
                onClick={() => setShowTagModal(false)}
                className="retro-font text-sm px-4 py-2 btn-90s bg-[#a8ffd9] text-[#0b0e13] w-full"
              >
                닫기
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
