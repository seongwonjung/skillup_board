export default function RetroEffects() {
  return (
    <>
      {/* CRT Scanline + Vignette overlay */}
      <div className="pointer-events-none absolute inset-0 mix-blend-soft-light opacity-40" aria-hidden="true">
        <div className="w-full h-full bg-[linear-gradient(rgba(255,255,255,0.03)_50%,rgba(0,0,0,0.08)_50%)] bg-[length:100%_2px]" />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0)_0%,rgba(0,0,0,0.5)_70%)]" aria-hidden="true" />
    </>
  );
}