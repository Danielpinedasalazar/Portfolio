/**
 * Ambient backdrop. Server Component — the drift is pure CSS, so this ships
 * no JavaScript at all.
 *
 * The orbs animate transform only (never filter or size), so the blur is
 * rasterised once and the compositor reuses it. Blur radii are deliberately
 * smaller than the original 130px: past roughly 80px the visual difference is
 * imperceptible while the cost keeps climbing.
 */
export function Background() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-bg"
    >
      <div
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage: `
            linear-gradient(rgb(var(--brand) / 0.06) 1px, transparent 1px),
            linear-gradient(to right, rgb(var(--brand) / 0.06) 1px, transparent 1px)
          `,
          backgroundSize: "64px 64px",
        }}
      />

      <div
        className="orb absolute -left-48 -top-48 h-[620px] w-[620px] rounded-full bg-brand/20 blur-[80px]"
        style={
          {
            "--orb-duration": "26s",
            "--orb-x": "44px",
            "--orb-y": "-30px",
          } as React.CSSProperties
        }
      />
      <div
        className="orb absolute -right-56 top-1/2 h-[520px] w-[520px] rounded-full bg-brand-2/15 blur-[70px]"
        style={
          {
            "--orb-duration": "32s",
            "--orb-delay": "-8s",
            "--orb-x": "-34px",
            "--orb-y": "40px",
          } as React.CSSProperties
        }
      />
      <div
        className="orb absolute -bottom-48 left-1/3 h-[440px] w-[440px] rounded-full bg-brand-3/10 blur-[70px]"
        style={
          {
            "--orb-duration": "38s",
            "--orb-delay": "-16s",
            "--orb-x": "22px",
            "--orb-y": "-22px",
          } as React.CSSProperties
        }
      />

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgb(var(--bg))_100%)]" />
    </div>
  );
}
