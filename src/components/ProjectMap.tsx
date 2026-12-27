import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useRef, useState, type KeyboardEvent } from "react";
import { Link } from "react-router";
import { projects } from "../content";
import { Buddy } from "./Buddy";
import { Poster } from "./Poster";
import { LiveLink } from "./LiveLink";

const spots = projects.map((_, i) => ({ x: ((i + 0.5) / projects.length) * 100, y: i % 2 ? 48 : 74 }));

const trail = spots
  .map(({ x, y }, i) => {
    if (i === 0) return `M0 ${y}H${x}`;
    const mid = (spots[i - 1].x + x) / 2;
    return `H${mid}V${y}H${x}`;
  })
  .join("") + "H100";

/** Level select. Every project is one press away, and arrow keys work too. */
export function ProjectMap() {
  const [selected, setSelected] = useState(0);
  const reduced = useReducedMotion();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const project = projects[selected];

  function onKeyDown(event: KeyboardEvent) {
    const last = projects.length - 1;
    const next = {
      ArrowRight: selected === last ? 0 : selected + 1,
      ArrowLeft: selected === 0 ? last : selected - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setSelected(next);
    tabs.current[next]?.focus();
  }

  return (
    <div>
      <div role="tablist" aria-label="Projects" onKeyDown={onKeyDown} className="relative h-52 sm:h-60">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden="true">
          <path d={trail} fill="none" stroke="#1a5659" strokeWidth="14" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
        </svg>
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute z-10 w-0"
          initial={false}
          animate={{ left: `${spots[selected].x}%`, top: `${spots[selected].y}%` }}
          transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 130, damping: 17 }}
        >
          <Buddy className="h-16 w-[3.2rem] -translate-x-1/2 -translate-y-[calc(100%+0.9rem)]" />
        </motion.div>
        {projects.map((p, i) => (
          <button
            key={p.slug}
            ref={(el) => { tabs.current[i] = el; }}
            type="button"
            role="tab"
            id={`tab-${p.slug}`}
            aria-selected={i === selected}
            aria-controls="project-panel"
            tabIndex={i === selected ? 0 : -1}
            onClick={() => setSelected(i)}
            className="group absolute flex -translate-x-1/2 -translate-y-6 flex-col items-center gap-2 pt-1"
            style={{ left: `${spots[i].x}%`, top: `${spots[i].y}%`, width: `${100 / projects.length}%` }}
          >
            <span
              className={`size-11 rounded-xl border-[5px] border-night transition-colors ${
                i === selected ? "bg-sun" : "bg-haze group-hover:bg-cream"
              }`}
            />
            <span className={`text-sm font-bold sm:text-base ${i === selected ? "text-sun" : "text-cream"}`}>{p.name}</span>
          </button>
        ))}
      </div>

      <div id="project-panel" role="tabpanel" aria-labelledby={`tab-${project.slug}`} className="mt-8">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={project.slug}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="grid items-center gap-7 md:grid-cols-[1.35fr_1fr] md:gap-12"
          >
            <Link to={`/projects/${project.slug}`} tabIndex={-1} aria-hidden="true" className="block">
              <Poster project={project} />
            </Link>
            <div>
              <h3 className="text-3xl sm:text-4xl">{project.name}</h3>
              <p className="mt-2 font-semibold text-haze">{project.kind}</p>
              <p className="mt-4 max-w-[42ch] text-lg leading-relaxed">{project.summary}</p>
              {project.usage && <p className="mt-3 text-lg font-bold text-sun">{project.usage}</p>}
              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-4">
                <Link to={`/projects/${project.slug}`} className="key key-sun">See how I built it</Link>
                <LiveLink project={project} />
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
