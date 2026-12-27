import type { ReactNode } from "react";
import type { Project } from "../content";

const art: Record<string, (c: Project["colors"]) => ReactNode> = {
  // Two paths that become one.
  pathward: ({ ink, pop }) => (
    <g fill="none" strokeWidth="44" strokeLinecap="round" strokeLinejoin="round">
      <path d="M330 470V330H500V210H690V-20" stroke={ink} />
      <path d="M800 470V370H610V268H500" stroke={pop} />
    </g>
  ),
  // Nearby, in rings.
  kith: ({ ink, pop }) => (
    <>
      <g fill="none" stroke={ink} strokeWidth="5">
        <circle cx="570" cy="230" r="90" />
        <circle cx="570" cy="230" r="170" opacity=".6" />
        <circle cx="570" cy="230" r="250" opacity=".3" />
      </g>
      <circle cx="570" cy="230" r="40" fill={ink} />
      <circle cx="645" cy="180" r="24" fill={pop} />
      <circle cx="430" cy="326" r="28" fill={pop} />
      <circle cx="712" cy="322" r="20" fill={ink} />
    </>
  ),
  // A tidy stack of tickets.
  ticketing: ({ ink, pop, bg }) => (
    <>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${400 + i * 34} ${84 + i * 92}) rotate(-5)`}>
          <rect width="330" height="112" rx="16" fill={i === 1 ? pop : ink} />
          <circle cy="56" r="17" fill={bg} />
          <circle cx="330" cy="56" r="17" fill={bg} />
          <path d="M44 42h150M44 70h92" stroke={bg} strokeWidth="11" strokeLinecap="round" />
        </g>
      ))}
    </>
  ),
};

/** The project's screenshot, or branded artwork until there is one. */
export function Poster({ project, className = "" }: { project: Project; className?: string }) {
  const { colors, name, screenshot, slug } = project;
  if (screenshot) {
    return <img src={screenshot} alt={`${name} screenshot`} className={`aspect-[16/9] w-full rounded-2xl object-cover object-top ${className}`} />;
  }
  return (
    <div className={`relative aspect-[16/9] w-full overflow-hidden rounded-2xl ${className}`} style={{ background: colors.bg }}>
      <svg viewBox="0 0 800 450" className="absolute inset-0 size-full" aria-hidden="true">
        {art[slug]?.(colors)}
      </svg>
      <span className="absolute bottom-[6%] left-[5%] font-display text-[clamp(1.4rem,4vw,2.75rem)] leading-none" style={{ color: colors.ink }}>
        {name}
      </span>
    </div>
  );
}
