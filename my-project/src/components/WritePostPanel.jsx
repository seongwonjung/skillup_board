export default function WritePostPanel() {
  return (
    <div className="bezel rounded-xl p-3 bg-[#0e131a]">
      <div className="pixel-border rounded-lg p-4 bg-[#0a1712]">
        <div className="retro-font text-[#2ce6a4] mb-3">WRITE A POST</div>
        <div className="space-y-2">
          <input
            placeholder="제목"
            className="w-full px-3 py-2 bg-[#0e131a] border border-[#2ce6a4]/40 focus:outline-none focus:border-[#2ce6a4] retro-font text-sm"
          />
          <textarea
            placeholder="내용 (Markdown 지원)"
            rows={4}
            className="w-full px-3 py-2 bg-[#0e131a] border border-[#2ce6a4]/40 focus:outline-none focus:border-[#2ce6a4] retro-font text-sm"
          />
          <div className="flex gap-2">
            <input
              placeholder="#태그, #쉼표, #구분"
              className="flex-1 px-3 py-2 bg-[#0e131a] border border-[#2ce6a4]/40 focus:outline-none focus:border-[#2ce6a4] retro-font text-sm"
            />
            <button className="retro-font text-xs px-3 py-2 btn-90s bg-[#a8ffd9] text-[#0b0e13]">업로드</button>
          </div>
        </div>
      </div>
    </div>
  );
}