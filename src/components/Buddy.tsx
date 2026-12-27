/** The 1up mascot: an up arrow with somewhere to be. */
export function Buddy({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 80" className={className} aria-hidden="true">
      <path d="M23 64v9M41 64v9" stroke="#ff6b52" strokeWidth="8" strokeLinecap="round" />
      <path d="M32 7 57 35H46v27H18V35H7z" fill="#ffd23f" stroke="#ffd23f" strokeWidth="7" strokeLinejoin="round" />
      <path d="M26 34v7M38 34v7" stroke="#051c1e" strokeWidth="5" strokeLinecap="round" />
      <path d="M27 50q5 4 10 0" stroke="#051c1e" strokeWidth="3" strokeLinecap="round" fill="none" />
    </svg>
  );
}

/** Pixel up arrow used for the hidden 1ups. */
export function PixelArrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 7 7" className={className} aria-hidden="true" shapeRendering="crispEdges" fill="currentColor">
      <path d="M3 0h1v1h1v1h1v1h1v1H5v3H2V4H0V3h1V2h1V1h1z" />
    </svg>
  );
}
