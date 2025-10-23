export default function SystemInfoPanel() {
  return (
    <div className="bezel rounded-xl p-3 bg-[#0e131a]">
      <div className="pixel-border rounded-lg p-4 bg-[#0a1712] retro-font text-xs">
        <div className="text-[#2ce6a4] mb-2">SYSTEM</div>
        <ul className="space-y-1">
          <li>• 서버 상태: <span className="text-[#a8ffd9]">ONLINE</span></li>
          <li>• 응답 속도: 42ms</li>
          <li>• DB: Mongo v6</li>
          <li>• 빌드: FastAPI v0.115</li>
        </ul>
        <div className="mt-3 text-[10px] opacity-70">
          로그인하면 글쓰기/북마크/좋아요가 활성화됩니다.
        </div>
      </div>
    </div>
  );
}