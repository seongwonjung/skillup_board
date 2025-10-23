import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";

export default function SearchFilter({ onSearch, onFilter }) {
  const [searchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSort, setSelectedSort] = useState("latest");
  const currentTag = searchParams.get("tag");
  const currentSearch = searchParams.get("search");

  useEffect(() => {
    setSearchTerm(currentSearch || "");
    setSelectedSort(searchParams.get("sort") || "latest");
  }, [currentSearch, searchParams]);

  const handleClearTag = () => {
    window.location.href = "/";
  };

  const handleSearch = () => {
    const trimmed = searchTerm.trim();
    if (!trimmed) {
      window.location.href = "/";
      return;
    }
    // #으로 시작하면 태그 검색
    if (trimmed.startsWith("#")) {
      const tag = trimmed.slice(1).trim();
      if (tag) {
        window.location.href = `/?tag=${tag}`;
      }
    } else {
      onSearch(trimmed);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const handleSortChange = (sort) => {
    setSelectedSort(sort);
    onFilter({ sort });
  };

  return (
    <div className="bezel rounded-xl p-3 bg-[#0e131a] mb-6">
      <div className="pixel-border rounded-lg p-4 bg-[#0a1712]">
        {/* 현재 필터 표시 */}
        {(currentTag || currentSearch) && (
          <div className="mb-3 flex flex-wrap gap-2 items-center">
            <span className="retro-font text-xs opacity-70">필터:</span>
            {currentTag && (
              <span className="retro-font text-xs px-3 py-1 bg-[#2ce6a4]/20 text-[#2ce6a4] border border-[#2ce6a4]/40 flex items-center gap-2">
                #{currentTag}
                <button
                  onClick={handleClearTag}
                  className="hover:text-[#ff6b6b]"
                >
                  ✕
                </button>
              </span>
            )}
            {currentSearch && (
              <span className="retro-font text-xs px-3 py-1 bg-[#9bf6ff]/20 text-[#9bf6ff] border border-[#9bf6ff]/40">
                "{currentSearch}"
              </span>
            )}
          </div>
        )}
        <div className="flex flex-col md:flex-row gap-3">
          {/* 검색 */}
          <div className="flex-1 flex gap-2">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="제목/내용 검색 또는 #태그명..."
              className="flex-1 px-3 py-2 bg-[#0e131a] border border-[#2ce6a4]/40 focus:outline-none focus:border-[#2ce6a4] retro-font text-sm"
            />
            <button
              onClick={handleSearch}
              className="retro-font text-xs px-4 py-2 btn-90s bg-[#2ce6a4] text-[#0b0e13]"
            >
              검색
            </button>
          </div>

          {/* 정렬 */}
          <div className="flex gap-2">
            <button
              onClick={() => handleSortChange("latest")}
              className={`retro-font text-xs px-3 py-2 btn-90s ${
                selectedSort === "latest"
                  ? "bg-[#1b1f27] text-[#a8ffd9]"
                  : "bg-[#a8ffd9] text-[#0b0e13]"
              }`}
            >
              최신순
            </button>
            <button
              onClick={() => handleSortChange("popular")}
              className={`retro-font text-xs px-3 py-2 btn-90s ${
                selectedSort === "popular"
                  ? "bg-[#1b1f27] text-[#a8ffd9]"
                  : "bg-[#a8ffd9] text-[#0b0e13]"
              }`}
            >
              인기순
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
