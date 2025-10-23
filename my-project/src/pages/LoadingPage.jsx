import RetroEffects from "../components/RetroEffects";

export default function LoadingPage() {
  return (
    <div className="min-h-screen bg-[#0a0e13] flex items-center justify-center">
      <RetroEffects />
      <div className="retro-font text-[#2ce6a4] text-xl animate-pulse">
        LOADING...
      </div>
    </div>
  );
}
