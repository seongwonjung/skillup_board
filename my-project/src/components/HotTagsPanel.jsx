import { useState, useEffect } from "react";

export default function HotTagsPanel() {
  const [hotTags, setHotTags] = useState([]);

  useEffect(() => {
    const fetchHotTags = async () => {
      try {
        const response = await fetch("http://localhost:8000/api/tags/hot?limit=7");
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

  return (
    <div id="tags" className="bezel rounded-xl p-3 bg-[#0e131a]">
      <div className="pixel-border rounded-lg p-4 bg-[#0a1712]">
        <div className="retro-font text-[#2ce6a4] mb-3">HOT TAGS</div>
        <div className="flex flex-wrap gap-2">
          {hotTags.length > 0 ? (
            hotTags.map((t) => (
              <button
                key={t.tag}
                onClick={() => (window.location.href = `/?tag=${t.tag}`)}
                className="retro-font text-[10px] px-2 py-1 bg-[#06281d] text-[#a8ffd9] hover:bg-[#083826]"
              >
                #{t.tag} ({t.count})
              </button>
            ))
          ) : (
            <div className="retro-font text-xs opacity-50">태그가 없습니다</div>
          )}
        </div>
      </div>
    </div>
  );
}