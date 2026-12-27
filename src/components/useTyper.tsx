import { useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

/** What gets typed. `slip` is typed first, noticed, then corrected. */
const LINES: { text: string; slip?: string }[] = [
  { text: "web apps." },
  { text: "mobile apps.", slip: "mobile asp" },
  { text: "internal tools." },
  { text: "your next app." },
];

function* frames(): Generator<[text: string, wait: number]> {
  for (let i = 0; ; i = (i + 1) % LINES.length) {
    const { text, slip } = LINES[i];
    let typed = "";
    const pace = () => 55 + Math.random() * 75;
    if (slip) {
      while (typed.length < slip.length) yield [(typed = slip.slice(0, typed.length + 1)), pace()];
      yield [typed, 420];
      while (!text.startsWith(typed)) yield [(typed = typed.slice(0, -1)), 110];
    }
    while (typed.length < text.length) yield [(typed = text.slice(0, typed.length + 1)), pace()];
    yield [typed, 2000];
    while (typed) yield [(typed = typed.slice(0, -1)), 32];
    yield ["", 260];
  }
}

export function useTyper() {
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [script] = useState(frames);
  const [text, setText] = useState("");

  useEffect(() => {
    if (reduced || paused) return;
    let timer = 0;
    const step = () => {
      const [next, wait] = script.next().value as [string, number];
      setText(next);
      timer = window.setTimeout(step, wait);
    };
    timer = window.setTimeout(step, 350);
    return () => clearTimeout(timer);
  }, [reduced, paused, script]);

  return {
    line: (
      <span aria-hidden="true" className="block min-h-[1.15em] whitespace-nowrap text-sun">
        {reduced ? "your next app." : text}
        <span className="caret ml-1 inline-block h-[0.8em] w-[0.09em] translate-y-[0.06em] bg-coral" />
      </span>
    ),
    toggle: reduced ? null : (
      <button type="button" onClick={() => setPaused(!paused)} className="min-h-11 text-sm text-haze underline underline-offset-4 hover:text-cream">
        {paused ? "Resume typing" : "Pause typing"}
      </button>
    ),
  };
}
